//"设备复位Reset"对象:

var turnner_reset_ob= {
    content:"转台变频器复位Reset",
    name:".bReset_Lenze",//PLC中的Bool变量名
    id:"table_reset",//操作按钮的id标签
    color1:"red",//按钮点击1次时的按钮输出色
    color2:"#C8C8C8",//按钮点击2次时的按钮输出色


    write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

    write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
    write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var turnner_enable_ob= {
   content:"转台变频器Enable使能",
   name0:".bEnable_Lenze",//PLC中的Bool变量名
   name:".bLenzeStateWord[1]",

   id:"table_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_turnner = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color2() };
                            if (value == false){ this.write_color1();
                                                   };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮点击2次时：输出0

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

                       };

var robot10_reset_ob= {
   content:"Robot10复位Reset",
   name:".bReset_Robot10",//PLC中的Bool变量名
   id:"robot10_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot10_enable_ob= {
   content:"Robot10 使能Enable",
   name0:".bEnable_Robot10",//PLC中的Bool变量名
   name:".bRobot10_StateWord[2]",//对应控制字
   id:"robot10_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot10 = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                   };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot15_reset_ob= {
   content:"Robot15复位Reset",
   name:".bReset_Robot15",//PLC中的Bool变量名
   id:"robot15_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot15_enable_ob= {
   content:"Robot15 使能Enable",
   name0:".bEnable_Robot15",//PLC中的Bool变量名
   name:".bRobot15_StateWord[2]",//对应控制字
   id:"robot15_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot15 = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                   };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot05_reset_ob= {
   content:"Robot05复位Reset",
   name:".bReset_Robot05",//PLC中的Bool变量名
   id:"robot05_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot05_enable_ob= {
   content:"Robot05 使能Enable",
   name0:".bEnable_Robot05",//PLC中的Bool变量名
   name:".bRobot05_StateWord[2]",//对应控制字
   id:"robot05_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot05 = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                   };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot03_reset_ob= {
   content:"Robot03复位Reset",
   name:".bReset_Robot03",//PLC中的Bool变量名
   id:"robot03_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot03_enable_ob= {
   content:"Robot03 使能Enable",
   name0:".bEnable_Robot03",//PLC中的Bool变量名
   name:".bRobot03_StateWord[2]",//对应控制字
   id:"robot03_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot03 = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                  };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot_shift_reset_ob= {
   content:"Robot_shift摇臂复位Reset",
   name:".bReset_Robot02",//PLC中的Bool变量名
   id:"robot_shift_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot_shift_enable_ob= {
   content:"Robot_shift摇臂 使能Enable",
   name0:".bEnable_Robot02",//PLC中的Bool变量名
   name:".bRobot02_StateWord[2]",//对应控制字
   id:"robot_shift_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot_shift = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                  };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot_H_reset_ob= {
   content:"Robot_H横旋复位Reset",
   name:".bReset_Robot01",//PLC中的Bool变量名
   id:"robot_H_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot_H_enable_ob= {
   content:"Robot_H横旋 使能Enable",
   name0:".bEnable_Robot01",//PLC中的Bool变量名
   name:".bRobot01_StateWord[2]",//对应控制字
   id:"robot03_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot_H = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                  };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };

var robot_V_reset_ob= {
   content:"Robot_V竖旋复位Reset",
   name:".bReset_Robot00",//PLC中的Bool变量名
   id:"robot_V_reset",//操作按钮的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#C8C8C8",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1

   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot_V_enable_ob= {
   content:"Robot_V竖旋 使能Enable",
   name0:".bEnable_Robot00",//PLC中的Bool变量名
   name:".bRobot00_StateWord[2]",//对应控制字
   id:"robot_V_enable",//操作按钮的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

    count: function()  {count_enable_robot_V = 0},
    read_value  :async function() {
                            let value = await eel.read_plc(this.name)();
                            if (value == true){ this.write_color1() };
                            if (value == false){ this.write_color2();
                                                  };
                            },

   write_value1:function() {eel.write_plc(this.name0, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name0, 0)},//按钮复位时：输出0
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮复位时：输出color2
                 };
