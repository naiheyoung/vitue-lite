import type { ShikiTransformer } from '@shikijs/core'
import { addClassToHast } from '@shikijs/core'

const codeBreakTransformer: ShikiTransformer = {
  name: 'codeBreakTransformer',
  code: hast => {
    addClassToHast(hast, ['whitespace-pre-wrap', 'break-words'])
  },
  pre: hast => {
    hast.properties.tabindex = '-1'
  }
}

export { codeBreakTransformer }
