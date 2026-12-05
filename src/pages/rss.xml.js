import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import siteConfig from '../data/site-config.ts';
import { sortItemsByStep } from '../utils/data-utils.ts';

export async function GET(context) {
    const steps = (await getCollection('p')).sort(sortItemsByStep);
    return rss({
        title: siteConfig.title,
        description: siteConfig.description,
        site: context.site,
        items: steps.map((step) => ({
            title: step.data.title,
            description: step.data.excerpt,
            link: `/p/${step.id}/`
        }))
    });
}
