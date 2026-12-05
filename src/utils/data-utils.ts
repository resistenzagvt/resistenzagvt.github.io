import { type CollectionEntry } from 'astro:content';
import { slugify } from './common-utils';

export function sortItemsByStep(itemA: CollectionEntry<'p'>, itemB: CollectionEntry<'p'>) {
    return itemA.data.step - itemB.data.step;
}

export function getAllTags(steps: CollectionEntry<'p'>[]) {
    const tags: string[] = [...new Set(steps.flatMap((step) => step.data.tags || []).filter(Boolean))];
    return tags
        .map((tag) => {
            return {
                name: tag,
                id: slugify(tag)
            };
        })
        .filter((obj, pos, arr) => {
            return arr.map((mapObj) => mapObj.id).indexOf(obj.id) === pos;
        });
}

export function getStepsByTag(steps: CollectionEntry<'p'>[], tagId: string) {
    return steps.filter((step) => (step.data.tags || []).map((tag) => slugify(tag)).includes(tagId));
}
