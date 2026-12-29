// const rootHttpUrl = "http://192.168.1.136:8848/"
const rootHttpUrl = "http://127.0.0.1:8848/"

export default {
  record: {
    page: rootHttpUrl + "record/page",
    file: rootHttpUrl + "record/file",
    cron: rootHttpUrl + "record/cron",
  },
  database: {
    groundStation: rootHttpUrl + "database/ground-station",
  },
  netRetireStat: {
    add: rootHttpUrl + "net-retire-stat/add"
  }
}