
interface MenuItem {
    id: number;
    title: string;
    link: string;
    has_dropdown: boolean;
    sub_menus?: {
        link: string;
        title: string;
    }[];
}

const menu_data: MenuItem[] = [
    {
        id: 1,
        title: "Home",
        link: "/",
        has_dropdown: false,
    },
    {
        id: 2,
        title: "Travel Packages",
        link: "/travel-packages",
        has_dropdown: false,
    },
    {
        id: 3,
        title: "About",
        link: "/about",
        has_dropdown: false,
    },
    {
        id: 4,
        title: "More",
        link: "#",
        has_dropdown: true,
        sub_menus: [
            { link: "/gallery", title: "Happy Guests Gallery" },
            { link: "/legitimacy", title: "Legitimacy Corner" },
        ],
    },
    {
        id: 5,
        has_dropdown: false,
        title: "Contact",
        link: "/contact",
    },
];

export default menu_data;
