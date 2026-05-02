
// 主菜单对象：
var manual_ob= {
       content:" 手动操作有效 ：",
       name:".bOperation_Man",//PLC中的变量名
       id:"manual",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_manual = 1},
       count2: function()  {count_manual = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };

var auto_ob= {
       content:" 自动运行 启动，有效",
       name:".bOperation_Auto",//PLC中的变量名
       id:"auto",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_auto = 1},
       count2: function()  {count_auto = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var Rob10_05_ob= {
       content:" Rob15/10/05/Table联动调试",
       name:".bSwitch_Auto",//PLC中的变量名
       id:"Rob10_05",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_Rob10_05 = 1},
       count2: function()  {count_Rob10_05 = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var Rob15_Table_ob= {
       content:" Rob15/Table联动调试",
       name:".bSwitch_table_rob15",//PLC中的变量名
       id:"Rob15_Table",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_Rob15_Table = 1},
       count2: function()  {count_Rob15_Table = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var open_ob= {
       content:" 开机触发 ：",
       name:".bInit_all",//PLC中的变量名

       id:"open",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_open = 1},
       count2: function()  {count_open = 0},

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var close_ob= {
       content:" 关机触发 ：",
       name:".bClose_All",//PLC中的变量名
       id:"close",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_close = 1},
       count2: function()  {count_close = 0},

       read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                                };
                                        },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮自动复位时：输出color2

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮自动复位时：输出color2

                     };


var ready_wash_ob= {
       content:" 洗车前的准备",
       name:".bReady_Car",//PLC中的变量名
       id:"push_in",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_ready = 1},
       count2: function()  {count_ready = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                          };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var wash_ob= {
       content:" 洗车启动，运行，有效",
       name:".bStart_Washing",//PLC中的变量名
       id:"washing",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_wash = 1},
       count2: function()  {count_wash = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };

var emergency_ob= {
       content:" 紧急停车 Emergency 启动：动力电源切断",
       name:".bAllStop",//PLC中的变量名
       id:"emergency",//html中的id标签
       color1:"red",//按钮点击1次时的按钮输出色
       color2:"black",//按钮点击2次时的按钮输出色

       count1: function()  {count_emergency = 1},
       count2: function()  {count_emergency = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };

var reset_ob= {
       content:" 复位  Reset按钮启动 ：",
       name:".bAll_Reset",//PLC中的变量名
       id:"reset",//html中的id标签
       color1:"red",//按钮点击1次时的按钮输出色
       color2:"black",//按钮点击2次时的按钮输出色
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

                     };

var plc_run_ob= {
       content:" 复位  PLC运行 ：",

       id:"plc_run",//html中的id标签
       color1:"red",//按钮点击1次时的按钮输出色
       color2:"black",//按钮点击2次时的按钮输出色
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
       write_value1:function() {eel.write_state(5, 0)},//按钮点击1次时：输出1

                     };


var homes_ob= {
       content:" 所有驱动器寻找0位",
       name:".bHome_All",//PLC中的变量名
       id:"homing_all",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_homes = 1},
       count2: function()  {count_homes = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };

var pause_ob= {
       content:" 暂停  Pause 有效 ：",
       name:".bPause",//PLC中的变量名
       id:"pause",//html中的id标签
       color1:"#00FF00",//按钮点击1次时的按钮输出色
       color2:"	#707070",//按钮点击2次时的按钮输出色

       count1: function()  {count_pause = 1},
       count2: function()  {count_pause = 0},
       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                          };
                                    },

       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
       write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2
       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                     };
var step_cancel_ob= {
       content:" 取消洗车程序 ：",
       name:".bstep_cancel",//PLC中的变量名
       id:"step_cancel",//html中的id标签
       color1:"red",//按钮点击1次时的按钮输出色
       color2:"#707070",//

       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
       write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

                     };

var limit_ob= {
       content:" 限位保护被触发：急停有效 ：",
       name:".bLim_On",//PLC中的变量名
       id:"limit",//html中的id标签
       color1:"red",//被触发时的按钮输出色
       color2:"#C8C8C8",//按钮点击时的按钮输出色


       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击时：输出color2

                     }
var drives_fault_ob= {
       content:" 驱动器故障报警 ：",
       name:".bFault_trig",//PLC中的变量名
       id:"Fault_trig",//html中的id标签
       color1:"red",//被触发时的按钮输出色
       color2:"#C8C8C8",//按钮点击时的按钮输出色


       write_color1:function()
            {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击时：输出color1
       write_color2:function()
            {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击时：输出color2

                     }
