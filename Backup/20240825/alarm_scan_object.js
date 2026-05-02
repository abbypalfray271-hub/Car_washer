
//"运行监控"对象:
var current_flow_ob= {
   content:"用水流量的当前值",
   name1:".bFlow_Current",//PLC中的Bool变量名
   name2:".wFlow_CurrentValue",//PLC中的变量名
   id1:"current_flow_reload",//操作按钮的id标签
   id2:"flowvalue_current",//输出值的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#707070",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮点击2次复位时：输出color2

                 };

var sum_flow_ob= {
   name1:".bFlow_Sum",//PLC中的变量名
   name2:".wFlow_SumValue",//PLC中的变量名
   content:"用水合计流量值",
   id1:"sum_flow-reload",//操作按钮的id标签
   id2:"flowvalue_sum",//输出值的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#707070",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1


   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };

var inverter_out1_ob= {
   name1:".bInvert_FreqOut",//PLC中的变量名
   name2:".wInvert_FreqOut",//PLC中的变量名
   content:"增压变频器输出频率",
   id1:"inverter_out1",//操作按钮的id标签
   id2:"inverter_out1_value",//输出值的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#707070",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
   read_value2: async function () {
                                   let value = await eel.read_plc(this.name2)();

                                   document.getElementById(ob.id2).value=value.toPrecision(4);
                                          },

   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };


var water_pressure_ob= {
   name:".Pressure",//PLC中的变量名
   content:"高压水压力值",
   id:"water_pressure",//操作按钮的id标签
                    };

var table_position_ob= {
   name:".position_360",//PLC中的变量名
   content:"转台实际位置值",
   id:"table_position",//操作按钮的id标签
                    };
var 0_sensor_action_ob= {
       content:" 转台0°位置传感器动作！",
       name:".bZero",//PLC中的变量名
       id:"0_sensor_action",//html中的id标签
       color1:"red",//被触发时的按钮输出色
       color2:"#C8C8C8",//按钮点击时的按钮输出色


       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击时：输出color2

                     }
var 180_sensor_action_ob= {
       content:" 转台180°位置传感器动作！",
       name:".bZero180",//PLC中的变量名
       id:"180_sensor_action",//html中的id标签
       color1:"red",//被触发时的按钮输出色
       color2:"#C8C8C8",//按钮点击时的按钮输出色


       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击时：输出color2

                     }






var Rob15_position_ob= {
   name:".Robot15_PositionActualValue",//PLC中的变量名
   content:"Rob15实际位置值",
   id:"Rob15_position",//操作按钮的id标签
                    };



var inverter_485busy_ob = {
    name:".Rs485_Busy",//PLC中的变量名

    content:"增压变频器通讯状态",
    id:"485_busy",//操作按钮的id标签

    color1:"red",//按钮点击1次时的按钮输出色
    color2:"#00FF00",//按钮点击2次时的按钮输出色
    write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
    write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮
                    };
var inverter_485error_ob = {

    name:".Rs485_error",//PLC中的变量名
    content:"增压变频器通讯状态",

    id:"Rs485_error",//操作按钮的id标签
    color1:"red",//按钮点击1次时的按钮输出色
    color2:"#707070",//按钮点击2次时的按钮输出色
    write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
    write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮
                    };



//报警对象：驱动器

    var turnner_inverterAlarm_ob = {
        content:"转台变频器报警：",
        name:".wLenzeStateWord",//PLC中的变量名：设备状态字
        name1:".bLenzeStateWord",//PLC中的变量名：设备状态字Bool数组
        alarm_arr:[ '0','输出禁止Enable Off：Power Disabled!','0','0','0','0','0','控制禁止,Inhibit!',
                    '0','0','0','0','warning提示！','有故障TRIP!','0','0']
                                    }
    var rob15_inverterAlarm_ob = {
        content:"robot15驱动器报警：",
        name:".wRobot15_StateWord",//PLC中的变量名：设备状态字
        name1:".bRobot15_StateWord",//PLC中的变量名：设备状态字Bool数组
        alarm_arr:['0','0','0','故障fault','0','0','0','warning提示！','0','0','0','0',
		    '0','Homing或Positioning Error!','0','0']
                                    }
    var rob10_inverterAlarm_ob = {
        content:"robot10驱动器报警：",
        name:".wRobot10_StateWord",//PLC中的变量名：设备状态字
        name1:".bRobot10_StateWord",//PLC中的变量名：设备状态字Bool数组
        alarm_arr:['0','0','0','故障fault','0','0','0','warning提示！','0','0','0','0',
		    '0','Homing或Positioning Error!','0','0']
                                    }
    var rob05_inverterAlarm_ob = {
        content:"robot05驱动器报警：",
        name:".wRobot05_StateWord",//PLC中的变量名：设备状态字
        name1:".bRobot05_StateWord",//PLC中的变量名：设备状态字Bool数组
        alarm_arr:['0','0','0','故障fault','0','0','0','warning提示！','0','0','0','0',
		    '0','Homing或Positioning Error!','0','0']
                                    }
    var rob03_inverterAlarm_ob = {
        content:"robot03驱动器报警：",
        name:".wRobot03_StateWord",//PLC中的变量名：设备状态字
        name1:".bRobot03_StateWord",//PLC中的变量名：设备状态字Bool数组


        alarm_arr:['0','0','0','故障fault','0','0','0','warning提示！','0','0','0','0',
		    '0','Homing或Positioning Error!','0','0']
                                    }


//报警对象：子站模块
    var slave_id_ob = {
        content:"子站模块报警：",
        name1:".bWcState_Slave",//PLC中的变量名：bool数组
        name2:".uiState_Slave",//PLC中的变量名：number数组,子站状态
        name3:".uislaveAddresses",//PLC中的变量名：number数组，子站编号
        wcstate_arr:[],//子站数据通讯状态
        slaveid_arr:[],//子站编号
        slaveState_arr:[],//子站状态
                       }


//"运行监控" 方法调用：

  //流量值读取：
  async function flow_read(ob) {
                                   let value = await eel.read_plc(ob.name2)();
                                   now_run = ob.content + " : " + value.toPrecision(4);
                                   alertRun_onoff();
                                   stampTime();
                                   run_alert();
                                   document.getElementById(ob.id2).value=value.toPrecision(4);
                                          };

  function current_flow1() {
                              {current_flow_ob.write_color1()};
                              {setTimeout(function(){current_flow_ob.write_color2()},500)};
                              {current_flow_ob.write_value1()};
                              {flow_read(current_flow_ob)};

                              };
  function sum_flow1() {
                              {sum_flow_ob.write_value1()};
                              {flow_read(sum_flow_ob)};
                              {sum_flow_ob.write_color1()};
                              {setTimeout(function(){ sum_flow_ob.write_color2() },
                                                             500)};


                              };
  function inverter_out1() {
                              {inverter_out1_ob.write_color1()};
                              {setTimeout(function(){inverter_out1_ob.write_color2()},500)};
                              {inverter_out1_ob.write_value1()};
                              {inverter_out1_ob.read_value2()};
                              };

  function ads_scan() {
                              ch("ads_reload");
                              setTimeout(function(){ ch3("ads_reload")},500);
                              read_plc_state();
                              };
  function alarm_clear() {
                              ch("alarm_clear");
                              setTimeout(function(){ ch33("alarm_clear")},500);
                              list_ob_alarm = [];
                              alert_clear_alarm();
                              };
  function alarm_check() {
                              ch("alarm_check");
                              setTimeout(function(){ ch33("alarm_check")},500);
                              read_store_alert();
                              alert_check_alarm();
                              };
  function alarm_show() {
                              ch("alarm_show");
                              setTimeout(function(){ ch3("alarm_show")},500);
                              alert_one_alarm();

                              };

