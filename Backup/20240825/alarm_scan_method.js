
//设备alarm状态字对象
let list_machine_alarm=[turnner_inverterAlarm_ob,rob15_inverterAlarm_ob,
            rob10_inverterAlarm_ob,rob05_inverterAlarm_ob,rob03_inverterAlarm_ob];

//alarm报警信息池
let list_ob_alarm=[];

//1.1解析(stateword中的)故障信息

//获取所有设备报警信息，丢入报警池list_ob_alarm

async function find_Arr_stateWord(obj) {
                                        let word_arr = await eel.read_plc(obj.name1)();
                                            let x;
                                         for(x in word_arr){

                if(word_arr[x]==true && obj.alarm_arr[x]!=='0'){
                                   let t = obj.content+obj.alarm_arr[x];
                                   list_ob_alarm.push(t);
                                                               }

                                                               };
                                };

let alarm_machine_all = () =>  {
                                    find_Arr_stateWord(list_machine_alarm[0]) ;
                                    find_Arr_stateWord(list_machine_alarm[1]) ;
                                    find_Arr_stateWord(list_machine_alarm[2]) ;
                                    find_Arr_stateWord(list_machine_alarm[3]) ;
                                    find_Arr_stateWord(list_machine_alarm[4]) ;
                                };




//1.2读取所有子站状态，丢入报警池list_ob_alarm

async function read_slave(ob)  {
                                    ob.wcstate_arr = await eel.read_plc(ob.name1)();
                                    ob.slaveState_arr = await eel.read_plc(ob.name2)();
                                    ob.slaveid_arr = await eel.read_plc(ob.name3)();

                                   };//读取arrow

let alert_slave_all = (ob) =>  {
        read_slave(ob);
        let s = ob.wcstate_arr;
        let n = ob.slaveid_arr;
        let t = ob.slaveState_arr;
             var x,y,z,w;
             for(x in s){
                            if(s[x]==true){
                     y = n[x]+ob.content+"数据通讯故障！";
                     list_ob_alarm.push(y)}//获取的信息丢入报警池(子站state数组解析后的故障信息)                                         }
                                         }
             for(z in t){
                            if(t[z]!==8){
                     w = n[z]+ob.content+"子站运行状态故障!"+"  "+t[z];
                     list_ob_alarm.push(w)}//获取的信息丢入报警池(子站state数组解析后的故障信息)                                         }
                                         }
                           };

//2.从故障报警表list_ob_alarm中：弹出1条报警，赋值给now_alarm

let check_alarm_list = () => {
                let lenth_list = list_ob_alarm.push();//当前信息数量
                if(lenth_list!==0){now_alarm = list_ob_alarm.shift()};//射出1条信息
                if(lenth_list==0){now_alarm=""};
                                                  };



//3.alarm报警信息窗口初始化：
function alarm_alert(){ $(function(){$('#time_stamp').text(now_time);$('#alarm_content')
                        .text(now_alarm) })
                      };//输出报警窗口:时间戳+内容

function alert_showAlarm(){ $(function(){$('#alert_alarm').toast('show')})};//显示窗口
function alert_hideAlarm(){ $(function(){$('#alert_alarm').toast('hide')})};//隐藏窗口
function alertAlarm_onoff(){
                            if(now_alarm==''){ alert_hideAlarm()};
                            if(now_alarm !==''){alert_showAlarm()};

                             };//选择：显示窗口or隐藏窗口

//弹出报警窗口:输出"now_alarm"
let alert_show = () => {
                        alertAlarm_onoff();
                        stampTime();
                        alarm_alert();

                     };

//4.操作1次：“读取+存储”所有报警信息(1.1+1.2)

  let read_store_alert = () =>{
                    alarm_machine_all();
                    alert_slave_all(slave_id_ob);
                               };
//5.操作:弹出故障报警窗口 (2+3)

  let alert_one_alarm = () =>{
                    check_alarm_list();
                    alert_show();
                             };

//提示：clear 过期报警alarm信息
let alert_clear_alarm = () => {
   now_run = "已删除：过期报警alarm信息!";
   alertRun_onoff();
   stampTime();
   run_alert();

      };

//提示：check 所有报警alarm信息
let alert_check_alarm = () => {
   now_run = "读取当前报警信息,并且存储!逐条读取：=>请点击按钮'Show:Alarm报警信息'";
   alertRun_onoff();
   stampTime();
   run_alert();

      };

