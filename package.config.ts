import {defineConfig} from '@sanity/pkg-utils'
import autoprefixer from 'autoprefixer'
import postcss from 'rollup-plugin-postcss'
import tailwindcss from 'tailwindcss'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',
  sideEffects: false,
  plugins: [
    postcss({
      extract: false,
      minimize: true,
      plugins: [tailwindcss, autoprefixer],
    }),
  ],
  // Remove this block to enable strict export validation
  tsdoc: {
    rules: {
      'ae-forgotten-export': 'off',
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})