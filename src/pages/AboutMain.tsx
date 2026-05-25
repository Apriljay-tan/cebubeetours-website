import About from '../components/pages/about';
import SEO from '../components/SEO';
import Wrapper from '../layouts/Wrapper';

const AboutMain = () => {
   return (
      <Wrapper>
         <SEO pageTitle={'About Cebu Bohol Bee Tour'} />
         <About />
      </Wrapper>
   );
};

export default AboutMain;
