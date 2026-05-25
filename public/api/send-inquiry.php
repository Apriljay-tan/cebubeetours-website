<?php
/**
 * Cebu Bohol Bee Tour — Inquiry Form Handler (PHPMailer / Hostinger SMTP)
 *
 * Accepts JSON POST from the React inquiry form.
 * Sends admin notification + customer confirmation via Hostinger SMTP.
 *
 * Deploy location: public_html/api/send-inquiry.php
 * PHPMailer files:  public_html/api/phpmailer/  (PHPMailer.php, SMTP.php, Exception.php)
 */

// ═══════════════════════════════════════════════════════════════════════════
//  SMTP CONFIG — edit only this block
// ═══════════════════════════════════════════════════════════════════════════
$smtpHost     = 'smtp.hostinger.com';
$smtpPort     = 465;                       // 465 = SSL/SMTPS
$smtpUser     = 'info@cebubeetours.com';   // Hostinger mailbox username
// ↓↓↓  PASTE YOUR MAILBOX PASSWORD HERE  ↓↓↓
$smtpPass     = 'PUT_EMAIL_PASSWORD_HERE';
// ↑↑↑  Do NOT share or commit this file after adding the real password  ↑↑↑
$fromEmail    = 'info@cebubeetours.com';   // must match $smtpUser on Hostinger
$fromName     = 'Cebu Bohol Bee Tour';

// ═══════════════════════════════════════════════════════════════════════════
//  BUSINESS CONFIG
// ═══════════════════════════════════════════════════════════════════════════
$adminEmail       = 'info@cebubeetours.com';   // receives admin notification
$companyName      = 'Cebu Bohol Bee Tour';
$siteUrl          = 'https://www.cebubeetours.com';
$phone1           = '0920 985 1802';
$phone2           = '0917 555 0793';
$logoUrl          = $siteUrl . '/assets/img/logo/logo.png';
$minSubmitSeconds = 3;  // anti-spam: minimum seconds between page load and submit

// ═══════════════════════════════════════════════════════════════════════════
//  DEBUG MODE — set to true locally to see detailed SMTP errors in response
//  ALWAYS keep false in production (never exposes credentials in output)
// ═══════════════════════════════════════════════════════════════════════════
$debugMode = false;

// ─────────────────────────────────────────────────────────────────────────────
// Suppress PHP error output (errors go to server log, not the JSON response)
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
// Optional: write to a custom log file — comment out to use server default
// ini_set('error_log', __DIR__ . '/../../logs/bee_inquiry.log');

// Always respond with JSON
header('Content-Type: application/json; charset=utf-8');

// POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Load PHPMailer (bundled in phpmailer/ sub-directory — no Composer required)
$pmDir = __DIR__ . '/phpmailer';
if (!file_exists($pmDir . '/PHPMailer.php')) {
    error_log('[BeeInquiry] PHPMailer files missing at ' . $pmDir);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server configuration error.']);
    exit;
}
require_once $pmDir . '/Exception.php';
require_once $pmDir . '/PHPMailer.php';
require_once $pmDir . '/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// ─── PARSE JSON BODY ─────────────────────────────────────────────────────────
$raw  = file_get_contents('php://input');
$body = json_decode($raw, true);

if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request body.']);
    exit;
}

// ─── ANTI-SPAM ───────────────────────────────────────────────────────────────
// Honeypot: must be empty
if (!empty($body['_honey'])) {
    // Silently accept to avoid tipping off bots
    echo json_encode(['success' => true, 'message' => 'Thank you! We will be in touch shortly.']);
    exit;
}

// Minimum submit time
$submitTime = isset($body['_t']) ? intval($body['_t']) : 0;
if ($submitTime > 0 && (time() - $submitTime) < $minSubmitSeconds) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Please slow down and try again.']);
    exit;
}

// ─── SANITIZE ────────────────────────────────────────────────────────────────
function sanitize(string $value): string {
    return htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
}

$fullName       = sanitize($body['fullName']       ?? '');
$email          = filter_var(trim($body['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$contactNumber  = sanitize($body['contactNumber']  ?? '');
$packageName    = sanitize($body['packageName']    ?? '');
$packageType    = sanitize($body['packageType']    ?? '');
$travelDate     = sanitize($body['travelDate']     ?? '');
$adults         = max(1, intval($body['adults']    ?? 1));
$kids           = max(0, intval($body['kids']      ?? 0));
$pickupLocation = sanitize($body['pickupLocation'] ?? '');
$additionalInfo = sanitize($body['additionalInfo'] ?? '');

// ─── VALIDATE ────────────────────────────────────────────────────────────────
$errors = [];
if (empty($fullName))      $errors[] = 'Full name is required.';
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email is required.';
if (empty($contactNumber)) $errors[] = 'Contact number is required.';
if (empty($packageName))   $errors[] = 'Travel package is required.';
if (empty($travelDate))    $errors[] = 'Travel date is required.';
if ($adults < 1)           $errors[] = 'At least 1 adult is required.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// ─── EMAIL TEMPLATES ─────────────────────────────────────────────────────────
$brandYellow = '#f5b700';
$brandBlack  = '#111111';

function emailWrapper(
    string $innerHtml,
    string $companyName,
    string $siteUrl,
    string $logoUrl,
    string $brandYellow,
    string $brandBlack,
    string $phone1,
    string $phone2
): string {
    return <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{$companyName}</title>
</head>
<body style="margin:0;padding:0;background:#f0f0f0;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:{$brandYellow};padding:28px 32px;text-align:center;">
            <img src="{$logoUrl}" alt="{$companyName}" width="160" style="max-width:160px;display:block;margin:0 auto;" />
          </td>
        </tr>
        <tr>
          <td style="padding:32px 36px;color:{$brandBlack};font-size:15px;line-height:1.7;">
            {$innerHtml}
          </td>
        </tr>
        <tr>
          <td style="background:#f9f9f9;border-top:1px solid #eeeeee;padding:20px 36px;text-align:center;font-size:13px;color:#888888;">
            <p style="margin:0 0 6px 0;font-weight:bold;color:{$brandBlack};">{$companyName}</p>
            <p style="margin:0 0 4px 0;">{$phone1} &nbsp;|&nbsp; {$phone2}</p>
            <p style="margin:0;"><a href="{$siteUrl}" style="color:{$brandYellow};text-decoration:none;">{$siteUrl}</a></p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
HTML;
}

// ─── ADMIN EMAIL BODY ─────────────────────────────────────────────────────────
$pickupRow = $pickupLocation
    ? "<tr><td style='padding:6px 12px;color:#555;'>Pickup / Hotel</td><td style='padding:6px 12px;font-weight:bold;'>{$pickupLocation}</td></tr>"
    : '';
$additionalRow = $additionalInfo
    ? "<tr><td style='padding:6px 12px;color:#555;vertical-align:top;'>Notes</td><td style='padding:6px 12px;'>" . nl2br($additionalInfo) . "</td></tr>"
    : '';

$adminBodyInner = <<<HTML
<h2 style="margin:0 0 20px 0;color:{$brandBlack};font-size:20px;">New Inquiry Received</h2>
<p style="margin:0 0 20px 0;color:#555;">A new travel inquiry was submitted through the website.</p>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;margin-bottom:24px;">
  <tr style="background:#fff8e1;">
    <td style="padding:6px 12px;color:#555;width:40%;">Full Name</td>
    <td style="padding:6px 12px;font-weight:bold;">{$fullName}</td>
  </tr>
  <tr>
    <td style="padding:6px 12px;color:#555;">Email</td>
    <td style="padding:6px 12px;"><a href="mailto:{$email}" style="color:{$brandYellow};">{$email}</a></td>
  </tr>
  <tr style="background:#fff8e1;">
    <td style="padding:6px 12px;color:#555;">Contact Number</td>
    <td style="padding:6px 12px;font-weight:bold;">{$contactNumber}</td>
  </tr>
  <tr>
    <td style="padding:6px 12px;color:#555;">Package</td>
    <td style="padding:6px 12px;">{$packageName}</td>
  </tr>
  <tr style="background:#fff8e1;">
    <td style="padding:6px 12px;color:#555;">Package Type</td>
    <td style="padding:6px 12px;">{$packageType}</td>
  </tr>
  <tr>
    <td style="padding:6px 12px;color:#555;">Travel Date</td>
    <td style="padding:6px 12px;font-weight:bold;">{$travelDate}</td>
  </tr>
  <tr style="background:#fff8e1;">
    <td style="padding:6px 12px;color:#555;">Adults</td>
    <td style="padding:6px 12px;">{$adults}</td>
  </tr>
  <tr>
    <td style="padding:6px 12px;color:#555;">Kids</td>
    <td style="padding:6px 12px;">{$kids}</td>
  </tr>
  {$pickupRow}
  {$additionalRow}
</table>
<p style="margin:0;font-size:13px;color:#888;">Reply to this email to respond directly to the customer.</p>
HTML;

$adminHtml = emailWrapper($adminBodyInner, $companyName, $siteUrl, $logoUrl, $brandYellow, $brandBlack, $phone1, $phone2);

// ─── CUSTOMER EMAIL BODY ──────────────────────────────────────────────────────
$custPickupRow = $pickupLocation
    ? "<tr><td style='padding:5px 10px;color:#555;'>Pickup / Hotel</td><td style='padding:5px 10px;'>{$pickupLocation}</td></tr>"
    : '';
$custAdditionalRow = $additionalInfo
    ? "<tr><td style='padding:5px 10px;color:#555;vertical-align:top;'>Special Request</td><td style='padding:5px 10px;'>" . nl2br($additionalInfo) . "</td></tr>"
    : '';

$custBodyInner = <<<HTML
<h2 style="margin:0 0 8px 0;font-size:22px;color:{$brandBlack};">Thank you, {$fullName}!</h2>
<p style="margin:0 0 20px 0;color:#555555;font-size:15px;">
  We have received your inquiry and our team will review it shortly. Here is a summary of what you submitted:
</p>
<div style="background:#fff8e1;border-left:4px solid {$brandYellow};border-radius:6px;padding:18px 20px;margin-bottom:24px;">
  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
    <tr>
      <td style="padding:5px 10px;color:#555;width:42%;">Package</td>
      <td style="padding:5px 10px;font-weight:bold;">{$packageName}</td>
    </tr>
    <tr>
      <td style="padding:5px 10px;color:#555;">Package Type</td>
      <td style="padding:5px 10px;">{$packageType}</td>
    </tr>
    <tr>
      <td style="padding:5px 10px;color:#555;">Travel Date</td>
      <td style="padding:5px 10px;font-weight:bold;">{$travelDate}</td>
    </tr>
    <tr>
      <td style="padding:5px 10px;color:#555;">Guests</td>
      <td style="padding:5px 10px;">{$adults} adult(s), {$kids} kid(s)</td>
    </tr>
    <tr>
      <td style="padding:5px 10px;color:#555;">Contact</td>
      <td style="padding:5px 10px;">{$contactNumber}</td>
    </tr>
    {$custPickupRow}
    {$custAdditionalRow}
  </table>
</div>
<h3 style="margin:0 0 12px 0;font-size:16px;color:{$brandBlack};">What happens next?</h3>
<ol style="margin:0 0 24px 0;padding-left:20px;color:#555555;font-size:14px;line-height:1.9;">
  <li>Our team will review your inquiry and check availability for your selected date.</li>
  <li>We will reach out to you via email or phone within 24 hours to confirm details and provide a quote.</li>
  <li>Once confirmed, we will send you the booking confirmation and payment instructions.</li>
</ol>
<p style="margin:0 0 20px 0;font-size:14px;color:#555555;">If you have any urgent questions, feel free to message us directly:</p>
<table cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
  <tr>
    <td style="padding-right:16px;">
      <a href="tel:+639209851802" style="display:inline-block;background:{$brandYellow};color:{$brandBlack};font-weight:bold;font-size:14px;padding:10px 20px;border-radius:6px;text-decoration:none;">{$phone1}</a>
    </td>
    <td>
      <a href="tel:+639175550793" style="display:inline-block;background:{$brandYellow};color:{$brandBlack};font-weight:bold;font-size:14px;padding:10px 20px;border-radius:6px;text-decoration:none;">{$phone2}</a>
    </td>
  </tr>
</table>
<p style="margin:0;font-size:13px;color:#aaaaaa;">
  This is an automated confirmation. Please do not reply directly to this email — contact us via phone or our official Facebook page instead.
</p>
HTML;

$custHtml = emailWrapper($custBodyInner, $companyName, $siteUrl, $logoUrl, $brandYellow, $brandBlack, $phone1, $phone2);

// ─── SEND VIA PHPMailer / SMTP ────────────────────────────────────────────────
/**
 * Creates a configured PHPMailer instance connected to Hostinger SMTP.
 * SMTP debug level is set to 0 in production (logs to error_log only).
 */
function createMailer(
    bool   $debugMode,
    string $smtpHost,
    int    $smtpPort,
    string $smtpUser,
    string $smtpPass,
    string $fromEmail,
    string $fromName
): PHPMailer {
    $mail = new PHPMailer(true); // true = throw exceptions on error
    $mail->isSMTP();
    $mail->Host       = $smtpHost;
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUser;
    $mail->Password   = $smtpPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // SSL on port 465
    $mail->Port       = $smtpPort;
    $mail->CharSet    = PHPMailer::CHARSET_UTF8;

    // Debug: 0 = off (production), 2 = full SMTP trace (local dev only).
    // When $debugMode is true, SMTP output is captured into $smtpLog below.
    $mail->SMTPDebug  = $debugMode ? SMTP::DEBUG_SERVER : SMTP::DEBUG_OFF;
    $mail->Debugoutput = 'error_log'; // always goes to server log, never to browser

    $mail->setFrom($fromEmail, $fromName);
    return $mail;
}

$smtpLog    = ''; // captures SMTP debug output (never sent to browser)
$adminSent  = false;
$custSent   = false;
$smtpError  = '';  // safe (no credentials) error message for logging

try {
    // ── Admin notification ────────────────────────────────────────────────────
    $mail = createMailer($debugMode, $smtpHost, $smtpPort, $smtpUser, $smtpPass, $fromEmail, $fromName);
    $mail->addAddress($adminEmail, $companyName);
    $mail->addReplyTo($email, $fullName); // reply goes to the customer
    $mail->Subject = "New Inquiry: {$fullName} — {$companyName}";
    $mail->isHTML(true);
    $mail->Body    = $adminHtml;
    $mail->AltBody = "NEW INQUIRY — {$companyName}\n\n"
        . "Full Name:      {$fullName}\n"
        . "Email:          {$email}\n"
        . "Contact Number: {$contactNumber}\n"
        . "Package:        {$packageName}\n"
        . "Package Type:   {$packageType}\n"
        . "Travel Date:    {$travelDate}\n"
        . "Adults:         {$adults}\n"
        . "Kids:           {$kids}\n"
        . ($pickupLocation ? "Pickup:         {$pickupLocation}\n" : "")
        . ($additionalInfo ? "Notes:          {$additionalInfo}\n" : "")
        . "\nReply to: {$email}\n";
    $mail->send();
    $adminSent = true;
    error_log("[BeeInquiry] Admin notification sent for {$fullName} <{$email}>");

    // ── Customer confirmation ─────────────────────────────────────────────────
    $mail->clearAddresses();
    $mail->clearReplyTos();
    $mail->addAddress($email, $fullName);
    $mail->Subject = "Your Inquiry with {$companyName} — We'll be in touch!";
    $mail->Body    = $custHtml;
    $mail->AltBody = "Thank you for your inquiry, {$fullName}!\n\n"
        . "We have received your request and will be in touch within 24 hours.\n\n"
        . "YOUR INQUIRY SUMMARY\n"
        . "---------------------\n"
        . "Package:      {$packageName}\n"
        . "Type:         {$packageType}\n"
        . "Travel Date:  {$travelDate}\n"
        . "Guests:       {$adults} adult(s), {$kids} kid(s)\n"
        . "Contact:      {$contactNumber}\n"
        . ($pickupLocation ? "Pickup:       {$pickupLocation}\n" : "")
        . ($additionalInfo ? "Notes:        {$additionalInfo}\n" : "")
        . "\nWHAT HAPPENS NEXT:\n"
        . "1. Our team will check availability for your travel date.\n"
        . "2. We will contact you within 24 hours to confirm and provide a quote.\n"
        . "3. Once confirmed, we will send booking confirmation and payment instructions.\n\n"
        . "Questions? Call us: {$phone1} or {$phone2}\n\n"
        . "— {$companyName}\n{$siteUrl}\n";
    $mail->send();
    $custSent = true;
    error_log("[BeeInquiry] Customer confirmation sent to {$email}");

} catch (Exception $e) {
    // Strip SMTP password from error messages before logging
    $rawError  = $mail->ErrorInfo ?? $e->getMessage();
    $smtpError = str_replace($smtpPass, '***', $rawError);
    error_log("[BeeInquiry] Mailer error for {$email}: {$smtpError}");
}

// ─── RESPONSE ────────────────────────────────────────────────────────────────
if ($adminSent) {
    echo json_encode([
        'success' => true,
        'message' => 'We will get back to you within 24 hours.'
            . ($custSent ? ' A confirmation email has been sent to your inbox.' : ''),
    ]);
} else {
    http_response_code(500);
    $responseError = $debugMode
        ? "SMTP error (debug mode): {$smtpError}"
        : 'Could not send email. Please contact us directly.';
    echo json_encode(['success' => false, 'message' => $responseError]);
}
