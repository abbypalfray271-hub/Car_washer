
//点动&回零点对象：

var turnner_p_ob= {
content:" 转台正向旋转 ：",
name:".bTableAcc_Manual",//PLC中的变量名
id:"table_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var turnner_n_ob= {
content:" 转台反向旋转 ：",
name:".bTableDcc_Manual",//PLC中的变量名
id:"table_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var turnner_home_ob= {
content:" 转台寻零 ：",
name:".bTableHoming_Man",//PLC中的变量名
id:"table_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_turnner = 1},
count2: function()  {count_home_turnner = 0},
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

var rob15_zero_ob= {
content:" robot15快速回原点 ：",
name:".bBackZero_Robot15",//PLC中的变量名
id:"Rob15_zero",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_zero_rob15 = 1},
count2: function()  {count_zero_rob15 = 0},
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
var rob15_p_ob= {
content:" robot15正向行走 ：",
name:".bRobot15Acc_Manual",//PLC中的变量名
id:"Rob15_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob15_n_ob= {
content:" robot15反向行走 ：",
name:".bRobot15Dcc_Manual",//PLC中的变量名
id:"Rob15_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob15_home_ob= {
content:" rob15寻零 ：",
name:".bRobot15_Home",//PLC中的变量名
id:"Rob15_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_rob15 = 1},
count2: function()  {count_home_rob15 = 0},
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

var rob10_zero_ob= {
content:" robot10快速回原点 ：",
name:".bBackZero_Robot10",//PLC中的变量名
id:"Rob10_zero",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_zero_rob10 = 1},
count2: function()  {count_zero_rob10 = 0},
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
var rob10_p_ob= {
content:" robot10正向行走 ：",
name:".bRobot10Acc_Manual",//PLC中的变量名
id:"Rob10_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob10_n_ob= {
content:" robot10反向行走 ：",
name:".bRobot10Dcc_Manual",//PLC中的变量名
id:"Rob10_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob10_home_ob= {
content:" rob10寻零 ：",
name:".bRobot10_Home",//PLC中的变量名
id:"Rob10_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_rob10 = 1},
count2: function()  {count_home_rob10 = 0},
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

var rob05_zero_ob= {
content:" robot05快速回原点 ：",
name:".bBackZero_Robot05",//PLC中的变量名
id:"Rob05_zero",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_zero_rob05 = 1},
count2: function()  {count_zero_rob05 = 0},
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
var rob05_p_ob= {
content:" robot05正向行走 ：",
name:".bRobot05Acc_Manual",//PLC中的变量名
id:"Rob05_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob05_n_ob= {
content:" robot05反向行走 ：",
name:".bRobot05Dcc_Manual",//PLC中的变量名
id:"Rob05_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob05_home_ob= {
content:" rob05寻零 ：",
name:".bRobot05_Home",//PLC中的变量名
id:"Rob05_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_rob05 = 1},
count2: function()  {count_home_rob05 = 0},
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

var rob03_zero_ob= {
content:" robot03快速回原点 ：",
name:".bBackZero_Robot03",//PLC中的变量名
id:"Rob03_zero",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_zero_rob03 = 1},
count2: function()  {count_zero_rob03 = 0},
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
var rob03_p_ob= {
content:" robot03正向行走 ：",
name:".bRobot03Acc_Manual",//PLC中的变量名
id:"Rob03_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob03_n_ob= {
content:" robot03反向行走 ：",
name:".bRobot03Dcc_Manual",//PLC中的变量名
id:"Rob03_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob03_home_ob= {
content:" rob03寻零 ：",
name:".bRobot03_Home",//PLC中的变量名
id:"Rob03_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_rob03 = 1},
count2: function()  {count_home_rob03 = 0},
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

var rob_shift_zero_ob= {
content:" robot_shift悬臂快速回原点 ：",
name:".bBackZero_Robot02",//PLC中的变量名
id:"Rob_shift_zero",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_zero_rob_shift = 1},
count2: function()  {count_zero_rob_shift = 0},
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
var rob_shift_p_ob= {
content:" robot_shift悬臂正向行走 ：",
name:".bRobot02_Foward",//PLC中的变量名
id:"Rob_shift_p",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob_shift_n_ob= {
content:" robot_shift悬臂反向行走 ：",
name:".bRobot02_Reverse",//PLC中的变量名
id:"Rob_shift_n",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
    {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
    {document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

             };
var rob_shift_home_ob= {
content:" rob_shift悬臂寻零 ：",
name:".bRobot02_Home",//PLC中的变量名
id:"Rob_shift_homing",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#C8C8C8",//按钮点击2次时的按钮输出色

count1: function()  {count_home_rob03 = 1},
count2: function()  {count_home_rob03 = 0},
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