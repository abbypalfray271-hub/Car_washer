
// 读取PLC变量状态：update按钮颜色；按钮计数器归0
// 轮询list：write_color_count
write_color_count = [ manual_ob,auto_ob, Rob10_05_ob,Rob15_Table_ob,ready_wash_ob,wash_ob,emergency_ob,
                      homes_ob,pause_ob,

                     step1_ob,step2_ob,step3_ob,step4_ob,step5_ob,step6_ob,

                     turnner_enable_ob,robot15_enable_ob,robot10_enable_ob,robot05_enable_ob,robot03_enable_ob,

                      water_valve1_ob, water_valve2_ob,water_valve3_ob,water_valve4_ob,water_valve5_ob,

                      water_inject_ob,highpress_bump_inject1_ob,

                      air_valve1_ob,air_valve2_ob,air_valve3_ob,air_valve4_ob,air_valve6_ob,air_valve8_ob,

                      foam_in_ob,foam_out_ob,air_press_ob,high_water_ob,low_water1_ob,

                      power_rob03_ob,power_rob05_ob,power_rob10_ob,power_rob15_ob,power_rob_shift_ob,power_rob_V_ob,
                      power_rob_H_ob,power_turnner_ob,

                      power_break10_ob,power_break15_ob,power_break_turnner_ob,power_homing_sensor_ob,
                      power_180_sensor_ob,

                      Rob_H_ob,Rob_V_ob,

                      robot15_man_position_ob,robot10_man_position_ob,robot05_man_position_ob,
                      robot03_man_position_ob,

                      turnner_zero_ob,rob15_zero_ob,rob10_zero_ob,rob05_zero_ob,rob03_zero_ob,rob_shift_zero_ob,

                      rob15_home_ob, rob10_home_ob, rob05_home_ob, rob03_home_ob,rob_shift_home_ob


                       ];


async function one_count(ob) {
                           let value = await eel.read_plc(ob.name)();

                           if (value == true){ ob.write_color1();
                                ob.count1();
                                };
                           if (value == false){ ob.write_color2();
                                ob.count2();
                               };

                              };
let update_one_count = () => { let i;
              for (i in write_color_count){ one_count(write_color_count[i])};
                             };

// 读取PLC变量状态：update按钮颜色；alert警示消息

write_color = [limit_ob,drives_fault_ob,inverter_485busy_ob,0_sensor_action_ob,180_sensor_action_ob,
                open_ob,close_ob]

async function one_color(ob) {
                           let value = await eel.read_plc(ob.name)();
                           if (value == true){ ob.write_color1() };
                           if (value == false){ ob.write_color2() };

                              };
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


























































































