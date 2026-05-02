
// 读取PLC变量状态：update按钮颜色；按钮计数器归0
// 轮询list(color_count_ob):同步颜色,点击数

color_count_ob = [ manual_ob,auto_ob,


                       ];


let update_one_color_count = () => { let i;
              for (i in color_count_ob){ color_count_ob[i].read_value()};
                             };





// 读取PLC变量状态：update按钮颜色；alert警示消息

color_alarm_ob = [limit_ob,drives_fault_ob]

let update_one_color = () => { let i;
              for (i in write_color){ one_color(write_color[i])};
                             };

// 读取PLC变量状态：update,alert警示消息

 async function alert_limit_alarm(){
                            let value = await eel.read_plc(limit_ob.name)();
                                if(value == true){
                                                    now_run = "限位开关被激活：Limited";
                                                    alertRun_onoff();
                                                    stampTime();
                                                    run_alert();
                                                 };
                              };

 async function alert_drives_fault_alarm(){
                            let value = await eel.read_plc(drives_fault_ob.name)();
                                if(value == true){
                                                    now_run = "Turner 或 Robot 驱动器故障!";
                                                    alertRun_onoff();
                                                    stampTime();
                                                    run_alert();
                                                 };
                              };



// 读取PLC变量状态：update显示值
real_value = [water_pressure_ob,inverter_485error_ob,table_position_ob,Rob15_position_ob];

async function waterpress_read() {
               let value = await eel.read_plc(water_pressure_ob.name)();

               document.getElementById(water_pressure_ob.id).value=value.toPrecision(3);
                                          };

async function table_position_read() {
               let value = await eel.read_plc(table_position_ob.name)();

               document.getElementById(table_position_ob.id).value=value.toPrecision(3);
                                          };

async function Rob15_position_read() {
               let value = await eel.read_plc(Rob15_position_ob.name)();

               document.getElementById(Rob15_position_ob.id).value=value.toPrecision(3);
                                          };

async function inverter_485error() {
               let read_value = await eel.read_plc(inverter_485error_ob.name)();
                   // alert(value);
               document.getElementById("Rs485_error").value="当前状态码:"+ read_value;
                                          };

//开机，关机完成监控：
async function open_read() {
               let value = await eel.read_plc(".bInit_Ok")();
               if (value == true)
                         { //alert(value);
                           document.getElementById("init_all").innerHTML="开机初始化已完成!";
                           document.getElementById("init_all1").style.visibility="hidden";
                           document.getElementById("close").style.visibility="visible";
                           close_open();};
               if (count_open ==2)  { close_open();}

                           };
async function close_read() {
               let value = await eel.read_plc(".bClose_Ok")();
               if (value == true)
                            //alert(value);
                         {  document.getElementById("close_all1").style.visibility="hidden";
                            document.getElementById("close_all").innerHTML="有序关机已完成!";
                            document.getElementById("open").style.visibility="visible";
                            close_close();}
               if (count_close ==2)  { close_close();}

                           };

//轮巡所有选定的PLC变量：

let update_all =() =>  setInterval(() =>{
                                   update_one_count();
                                   update_one_color();
                                   alert_limit_alarm();
                                   alert_drives_fault_alarm();
                                   waterpress_read();
                                   inverter_485error();
                                   table_position_read();
                                   Rob15_position_read();
                                         },100);
let update_one =() => {
                        update_one_count();
                        update_one_color();
                        alert_limit_alarm();
                        alert_drives_fault_alarm();
                        waterpress_read();
                        inverter_485error();
                        table_position_read();
                        Rob15_position_read();
                      };

let update_open =() =>  setInterval(() =>{
                                    open_read();
                                         },100);

let update_close =() =>  setInterval(() =>{
                                    close_read();
                                         },100);



//关闭轮巡：
let close_update_all =() =>  clearInterval(update_all);

let close_open =() =>  clearInterval(update_open);

let close_close =() =>  clearInterval(update_close);


























































































