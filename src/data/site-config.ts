export type Link = {
    text: string;
    href: string;
};

export type SiteConfig = {
    socialLinks: Link[];
};

const siteConfig: SiteConfig = {
    socialLinks: [
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/samantha-chu/'
        },
        {
            text: 'Medium',
            href: 'https://medium.com/@chusamantha'
        },
        {
            text: 'Literal',
            href: 'https://literal.club/samanthachu/'
        }
    ]
};

export default siteConfig;
