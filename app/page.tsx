import { readFileSync } from 'node:fs'
import path from 'node:path'

// The page body lives in content/page.html so copy and layout can be edited as
// plain HTML. It is read at build time, so the export stays fully static.
// Motion is in public/js/site.js, loaded from the layout.
const markup = readFileSync(path.join(process.cwd(), 'content', 'page.html'), 'utf8')

export default function Home() {
  return <div id="top" dangerouslySetInnerHTML={{ __html: markup }} />
}
