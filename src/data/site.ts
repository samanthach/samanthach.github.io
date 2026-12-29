export const links = {
    email: 'mailto:samantha.chu@gmail.com',
    resume: '/samantha-chu-resume.pdf',
    linkedin: 'https://www.linkedin.com/in/samantha-chu/',
    medium: 'https://medium.com/@chusamantha',
    literal: 'https://literal.club/samanthachu/'
};

export const results = [
    { figure: '24', text: 'A/B tests on content recommendations, 67% of which raised pageviews per session' },
    { figure: '+16%', text: 'click-through on premium story features, with 9% deeper scrolling' },
    { figure: '+4.1%', text: 'click-through after reorganizing the top of the homepage' }
];

export const community = [
    {
        title: 'Tech conferences',
        text: "Since June 2025 I've volunteered on staff with GitNation at JSNation and React Summit, helping with event logistics and speaker coordination."
    },
    {
        title: 'iMentor',
        text: 'From 2022 to 2024 I mentored a high school student through college admissions and planning for life after graduation.'
    },
    {
        title: 'Cycle for Survival',
        text: "I'm a fundraising volunteer and team captain, and organized a team for the annual New York City event in 2022, 2023 and 2024."
    },
    {
        title: 'Teaching',
        text: "I was a teaching assistant for multiple courses at Cornell and received the Teaching Assistant Recognition Award when I graduated. I'm also a certified cycling and pilates instructor."
    }
];

// Descriptions for images in src/assets/art, keyed by file name. Screen readers read `alt` aloud.
// `position` shifts the thumbnail crop when the default (centered) cuts something off.
export const artDetails: Record<string, { alt?: string; position?: string }> = {
    '01-plaid-shirt.jpg': { alt: 'A couple standing close, one in a gray dress and one in a red plaid shirt and glasses, on pale blue' },
    '02-suit-and-white-dress.jpg': { alt: 'A couple side by side, one in a dark suit and patterned tie and one in a white dress, on sage green' },
    '03-summer-couple.jpg': { alt: 'A barefoot couple in summer clothes under the handwritten date 10.08.17, on pink', position: '50% 60%' },
    '04-formal-night.jpg': { alt: 'A couple dressed for a formal, with a flower corsage and bright red shoes, on cream' },
    '05-piggyback.jpg': { alt: 'One person giving another a piggyback ride, on sky blue', position: '50% 100%' },
    '06-happy-birthday-mom.jpg': { alt: 'A child holding on to their mother, with Korean lettering that reads "Happy birthday, Mom. I love you"' },
    '07-happy-fathers-day.jpg': { alt: 'A father holding a small child, with Korean lettering that reads "Happy Father\'s Day, Dad. I love you"' },
    '08-congratulations.jpg': { alt: 'Two friends posing under the word "congratulations", one in a graduation cap, on lilac' },
    '09-three-friends.jpg': { alt: 'Three friends in hoodies and jeans with their arms around each other, on mint green' },
    '10-embrace.jpg': { alt: 'One person hugging another from behind, on cream' },
    '11-kiss-on-the-cheek.jpg': { alt: 'One person kissing another on the cheek, one in a bright striped top with a fringe, on white' },
    '12-black-tie-kiss.jpg': { alt: 'A couple in black evening wear kissing, on light blue' },
    '13-festival-hug.jpg': { alt: 'A couple hugging, one in a band T-shirt and sunglasses, on pale pink' },
    '14-matching-sweatshirts.jpg': { alt: 'Two friends posing in matching white sweatshirts, on pink' },
    '15-monster-costume.jpg': { alt: 'A piggyback ride with one person in a furry blue monster mask, under the date 10.29.2019, on lavender' },
    '16-mouse-ears.jpg': { alt: 'A couple in casual clothes with a heart and two mouse-ear shapes above them, on pale yellow' },
    '17-baseball-cap.jpg': { alt: 'One person in a baseball cap with an arm around another holding a quilted black bag, on bright pink' },
    '18-matching-black.jpg': { alt: 'A couple in black tops and jeans with their arms around each other, on gray' },
    '19-night-out.jpg': { alt: 'A couple dressed for a night out, on pale teal', position: '50% 100%' },
    '20-collage.jpg': { alt: 'A collage of many of these portraits, along with others of friends and couples' }
};
