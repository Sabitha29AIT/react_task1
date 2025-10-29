export default class TaskDetails{
   constructor(taskNo, taskName, completedStatus){
    this.taskNo = taskNo;
    this.taskName = taskName;
    this.completedStatus = completedStatus;
   }
 
   toggleComplete(){
    this.completedStatus = !this.completedStatus;
   }

}