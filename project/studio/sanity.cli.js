import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'wmwldhze',
    dataset: 'production'
  },
  deployment: {
    appId: 'x1iltlyk63t7df1uofimvjy3',
    autoUpdates: true,
  }
})
