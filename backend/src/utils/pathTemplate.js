const DEFAULT_TEMPLATE = 'chapters/1/chapter_{id}/chapter.pdf';

export function buildChapterPath(id) {
  const tpl = process.env.GCS_CHAPTER_PATH_TEMPLATE || DEFAULT_TEMPLATE;
  return tpl.replaceAll('{id}', String(id));
}

export { DEFAULT_TEMPLATE };
