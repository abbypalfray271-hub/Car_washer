
// 需监控对象：

//1.指示灯监视

all_ob= [manual_ob,open_ob,close_ob,ready_wash_ob,wash_ob,off_wash_ob,emergency_ob,pause_ob,step_cancel_ob,
            supplements_off_ob,home_all_ob,

            step1_ob,step2_ob,step3_ob,step4_ob,step5_ob,

            drives_fault_ob,StateMachine_fault_ob,LaserSensor_Off_ob,LimitSensor_Trip_ob,LimitSwitch_Trip_ob,
            scan_data_ob,scan_data_fault_ob,initial_position_lost_ob,Angle_Trip_ob,AirPressure_Fault_ob,WaterPressure_Fault_ob,

            water_valve1_ob,water_valve2_ob,water_valve3_ob,water_valve4_ob,water_inject_ob,bump_inject1_ob,
            air_valve1_ob,air_valve2_ob,air_valve3_ob,air_valve4_ob,air_valve6_ob,air_valve8_ob,
            foam_in_ob,foam_out_ob,low_water1_ob,high_water_ob,air_press_ob,
            power_rob03_ob,power_rob05_ob,power_rob10_ob,power_break10_ob,power_rob15_ob,power_break15_ob,
            power_rob_H_ob, power_rob_V_ob,power_rob_shift_ob,
            power_turnner_ob,power_break_turnner_ob,homing_sensor_ob,sensor_180_ob,

            table_enable_ob,turnner_error_data_ob,robot03_enable_ob,robot03_error_data_ob,
            robot05_enable_ob,robot05_error_data_ob,robot10_enable_ob,robot10_error_data_ob,
            robot15_enable_ob,robot15_error_data_ob,robot_V_enable_ob,robot_V_error_data_ob,
            robot_H_enable_ob,robot_H_error_data_ob,robot_shift_enable_ob,robot_shift_error_data_ob,

            Controller_State_ob,EL1809_1002_State_ob,EL1809_1003_State_ob,EL2809_1004_State_ob,EL2809_1005_State_ob,
            EL2809_1006_State_ob,EL3058_1007_State_ob,EL6021_1008_State_ob,EL5151_1009_State_ob,EL6751_1010_State_ob,
            EK1110_1011_State_ob,Lenze8400_1012_State_ob,Rob15_1013_State_ob,Rob05_1014_State_ob,Rob10_1015_State_ob,
            Rob03_1016_State_ob,RobShift_1017_State_ob,RobH_1018_State_ob,RobV_1019_State_ob,Water_Pressure_ob,

            robot15_man_position_ob,robot03_man_position_ob,robot05_man_position_ob,robot10_man_position_ob,robot_shift_man_position_ob,

            Wrong_Record_03_ob,Wrong_Record_04_ob,Wrong_Record_05_ob,Wrong_Record_06_ob,Wrong_Record_Tire_ob,Wrong_Deg_Rob02_ob,
             WrongData_Robot05_P1_ob,WrongData_Robot10_P_ob,Distance2_State_ob,Distance3_State_ob,
            Distance4_State_ob,Distance5_State_ob,Distance6_State_ob,LimTouch_V_Fault_ob,LimTouch_H_Fault_ob,

            read_run_in_car_ob,read_run_out_car_ob,Record_Data_ob,
            table_homing_ob,Rob15_zero_ob,Rob15_homing_ob,Rob10_zero_ob,Rob10_homing_ob,Rob05_zero_ob,Rob05_homing_ob,
            Rob03_zero_ob,Rob03_homing_ob,Rob_shift_zero_ob,Rob_shift_homing_ob,Rob_V_run_ob,Rob_H_run_ob



          ]
once_ob= [turnner_Actual_Position_ob,Rob_Shift_Actual_Position_ob,Rob03_Actual_Position_ob,Rob05_Actual_Position_ob,
            Rob10_Actual_Position_ob,Rob15_Actual_Position_ob,Distance_Rob10_Actual_Value_ob,Distance_Rob05_Actual_Value_ob,
            Rob_V_Active_Torque_ob,Rob_H_Active_Torque_ob,Rob_Shift_Active_Torque_ob
            ]


let map_all_ob = () => { let i;
                          for (i in all_ob){ all_ob[i].read_value()};
                         };

const update_all_ob =() =>  setInterval( () =>{
                                            map_all_ob();

                                             },500);

//2.Alarm信息:

alert_ob= [
            drives_fault_ob,StateMachine_fault_ob,LaserSensor_Off_ob,LimitSensor_Trip_ob,LimitSwitch_Trip_ob,
            scan_data_ob,scan_data_fault_ob,initial_position_lost_ob,Angle_Trip_ob,WaterPressure_Fault_ob,AirPressure_Fault_ob,
             read_run_in_car_ob,read_run_out_car_ob,Record_Data_ob



          ]

let map_alert_ob = () => { let i;
                          for (i in alert_ob){ alert_ob[i].alert_content()};
                         };

 let update_alert_ob =() =>  setInterval( () =>{
                                            map_alert_ob();

                                             },5000);

//4.存储logger信息:

logger_ob= [
            drives_fault_ob,StateMachine_fault_ob,LaserSensor_Off_ob,LimitSensor_Trip_ob,LimitSwitch_Trip_ob,
            scan_data_ob,scan_data_fault_ob,initial_position_lost_ob,Angle_Trip_ob,WaterPressure_Fault_ob,AirPressure_Fault_ob,


          ];

logger_list= [ ] ;

let map_logger_ob = () => {

                          for (i in logger_ob)




                           {
                                        if(logger_ob[i].value_old==false && logger_ob[i].value_new==true)

                                            {

                                                let time=stampTime();
                                                logger_list.push(time+"------------------"+logger_ob[i].logger_content1);

                                                logger_ob[i].value_old=logger_ob[i].value_new;

                                                };
                                        if(logger_ob[i].value_old==true && logger_ob[i].value_new==false )

                                               {

                                                let time=stampTime();
                                                logger_list.push(time+"------------------"+logger_ob[i].logger_content0);

                                                logger_ob[i].value_old=logger_ob[i].value_new;
                                                };



                            };

                          }


let update_logger_ob =() =>  setInterval( () =>{
                                                    map_logger_ob();

                                             },5000);


let write_logger_file = () => {
                                eel.write_file_text(logger_list);
                                logger_list= [ ] ;
                                }

let close_app = () =>{

                        write_logger_file();
                        setTimeout(function(){ window.close(); }, 2000);

                        };

let quit_app = () =>{
                        if(window.closed)
                            {write_logger_file();}
                        };






/*
// 读取PLC变量状态：update显示值
//real_value = [water_pressure_ob,inverter_485error_ob,table_position_ob,Rob15_position_ob];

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



let update_open =() =>  setInterval(() =>{
                                    open_read();
                                         },100);

let update_close =() =>  setInterval(() =>{
                                    close_read();
                                         },100);






*/























































































