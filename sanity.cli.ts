import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'uky8kh69',
    dataset: 'production'
  },
  deployment: {
    appId: 'jin9btt8zk1d8o9o4na2ktpa',
    autoUpdates: true,
  }
})
