import avatar from '../assets/images/avatar.jpg';
import copertina from '../assets/images/copertina-libro.jpg';
import copertinaw from '../assets/images/copertina-wide.png';
import monumento from '../assets/images/monumento.jpeg'
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://resistenzagvt.github.io',
    avatar: {
        src: copertina,
        alt: 'La copertina del libro'
    },
    title: "Appunti per una storia dell'antifascismo e della Resistenza a Gardone Val Trompia e dintorni",
    subtitle: 'R. Bondio, P. Bonetti, F. Ceretti, V. Maffina, P. Pagani',
    description: '',
    image: {
        src: '/copertina-wide.png',
        alt: "Appunti per una storia dell'antifascismo e della Resistenza a Gardone Val Trompia e dintorni"
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Il progetto',
            href: '/progetto'
        },
        {
            text: 'I passi',
            href: '/p'
        },
        {
            text: 'Indice tematico',
            href: '/tags'
        }
    ],
    footerNavLinks: [
        /*{
            text: 'About',
            href: '/about'
        },
        {
            text: 'Contact',
            href: '/contact'
        },
        {
            text: 'Terms',
            href: '/terms'
        },
        {
            text: 'Download theme',
            href: 'https://github.com/JustGoodUI/dante-astro-theme'
        }*/
    ],
    socialLinks: [
        /*{
            text: 'Dribbble',
            href: 'https://dribbble.com/'
        },
        {
            text: 'Instagram',
            href: 'https://instagram.com/'
        },
        {
            text: 'X/Twitter',
            href: 'https://twitter.com/'
        }*/
    ],
    hero: {
        title: "La Resistenza a Gardone V.T. (BS)",
        text: "In questo sito troverete una raccolta di passi dal libro, scritto da R. Bondio, P. Bonetti, F. Ceretti, V. Maffina e P. Pagani.",
        image: {
            src: copertinaw,
            alt: 'Copertina Libro',
            caption: "La copertina"
        }
    },
    /*subscribe: {
        enabled: true,
        title: 'Subscribe to Dante Newsletter',
        text: 'One update per week. All the latest posts directly in your inbox.',
        form: {
            action: '#'
        }
    },*/
    stepsPerPage: 8
};

export default siteConfig;
