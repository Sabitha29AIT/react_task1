export default class Notification {
    constructor(notificationid,notificationTitle, description, isRead){
        this.notificationTitle = notificationTitle;
        this.description = description;
        this.isRead = isRead;
        this.notificationid = notificationid;
    }
}