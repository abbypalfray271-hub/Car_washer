
//手动给电/掉电：资源类对象：
//现场：水阀电源

var water_valve1_ob= {
content:" 1#高压水阀：",
name:".bControlWord2_Supplements[9]",//PLC中的变量名
id:"water_valve1",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_valve1 = 1},
count2: function()  {count_water_valve1 = 0},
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

var water_valve2_ob= {
content:" 2#高压水阀：",
name:".bControlWord2_Supplements[10]",//PLC中的变量名
id:"water_valve2",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_valve2 = 1},
count2: function()  {count_water_valve2 = 0},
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

var water_valve3_ob= {
content:" 3#高压水阀：",
name:".bControlWord2_Supplements[11]",//PLC中的变量名
id:"water_valve3",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_valve3 = 1},
count2: function()  {count_water_valve3 = 0},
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

var water_valve4_ob= {
content:" 4#高压水阀：",
name:".bControlWord2_Supplements[12]",//PLC中的变量名
id:"water_valve4",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_valve4 = 1},
count2: function()  {count_water_valve4 = 0},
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

var water_valve5_ob= {
content:" 5#高压水阀：",
name:".bControlWord2_Supplements[13]",//PLC中的变量名
id:"water_valve5",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_valve5 = 1},
count2: function()  {count_water_valve5 = 0},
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

var water_inject_ob= {
content:" 储水罐补水阀：",
name:".bControlWord1_Supplements[4]",//PLC中的变量名
id:"water_inject",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_water_inject = 1},
count2: function()  {count_water_inject = 0},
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

var highpress_bump_inject1_ob= {
content:" 高压水泵进水阀1：",
name:".bControlWord1_Supplements[5]",//PLC中的变量名
id:"bump_inject1",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_highpress_bump_inject1 = 1},
count2: function()  {count_highpress_bump_inject1 = 0},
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




//现场：高压汽阀

var air_valve1_ob= {
content:" 1#高压气阀：",
name:".bControlWord2_Supplements[1]",//PLC中的变量名
id:"air_valve1",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve1 = 1},
count2: function()  {count_air_valve1 = 0},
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

var air_valve2_ob= {
content:" 2#高压气阀：",
name:".bControlWord2_Supplements[2]",//PLC中的变量名
id:"air_valve2",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve2 = 1},
count2: function()  {count_air_valve2 = 0},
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

var air_valve3_ob= {
content:" 3#高压气阀：",
name:".bControlWord2_Supplements[3]",//PLC中的变量名
id:"air_valve3",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve3 = 1},
count2: function()  {count_air_valve3 = 0},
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

var air_valve4_ob= {
content:" 4#高压气阀：",
name:".bControlWord2_Supplements[4]",//PLC中的变量名
id:"air_valve4",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve4 = 1},
count2: function()  {count_air_valve4 = 0},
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

var air_valve6_ob= {
content:" 6#清除剩水高压气阀：",
name:".bControlWord2_Supplements[6]",//PLC中的变量名
id:"air_valve6",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve6 = 1},
count2: function()  {count_air_valve6 = 0},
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

var air_valve8_ob= {
content:" 8#吹干传感器高压气阀：",
name:".bControlWord2_Supplements[8]",//PLC中的变量名
id:"air_valve8",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_air_valve8 = 1},
count2: function()  {count_air_valve8 = 0},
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
//现场：泡沫机对象
var foam_in_ob= {
content:" 泡沫机输入供电：电源&进水&7#气阀进气",
name:".bControlWord2_Supplements[7]",//PLC中的变量名
id:"foam_in",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_foam_in = 1},
count2: function()  {count_foam_in = 0},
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

var foam_out_ob= {
content:" 泡沫机输出供电：5#气阀出液",
name:".bControlWord2_Supplements[5]",//PLC中的变量名
id:"foam_out",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_foam_out = 1},
count2: function()  {count_foam_out = 0},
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
//现场：空压机，水泵变频器对象

var air_press_ob= {
content:" 空压机供电",
name:".bControlWord1_Supplements[7]",//PLC中的变量名
id:"air_press",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_air_press = 1},
count2: function()  {count_air_press = 0},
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

var high_water_ob= {
content:" 高压水泵变频器供电",
name:".bControlWord1_Supplements[1]",//PLC中的变量名
id:"high_water",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_high_water = 1},
count2: function()  {count_high_water = 0},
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

var low_water1_ob= {
content:" 增压供水泵1变频器供电",
name:".bControlWord1_Supplements[6]",//PLC中的变量名
id:"low_water1",//html中的id标签

color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_low_water1 = 1},
count2: function()  {count_low_water1 = 0},
read_value  :async function() {
                        let value = await eel.read_plc(this.name)();
                        if (value == true){ this.write_color1() };
                        if (value == false){ this.write_color2();
                                              };
                        },

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1;},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
                             };


var pump_ob= {
content:"高压水泵变频器频率给定",
name1:".bInvert_Run",//PLC中的Bool变量名
name2:".bInvert_Stop",//PLC中的Bool变量名
name3:".bInvert_FreqIn",//PLC中的Bool变量名
name4:".wInvert_FreqIn",//PLC中的word变量名

id1:"pump_run",//操作按钮的id标签
id2:"pump_value",//操作数的id标签
color1:"red",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色


write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出1
write_value6:function() {eel.write_plc(this.name1, 0)},//按钮点击2次时：输出0
write_value2:function() {eel.write_plc(this.name2, 1)},//按钮点击1次时：输出1
write_value5:function() {eel.write_plc(this.name2, 0)},//按钮点击2次时：输出0
write_value4:function() {let v_number=Number(document.getElementById(this.id2).value);
        //alert(v_number);
        eel.write_plc(this.name4, v_number);
         },//按钮点击1次时：输入值输出
write_value3:function() {eel.write_plc(this.name3, 1)},//按钮点击1次时：输出1

write_color1:function()
{document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

};

var inverter_out2_ob= {
   name1:".bInvert_FreqOut",//PLC中的变量名
   name:".wInvert_FreqOut",//PLC中的变量名
   content:"增压变频器输出频率",
   id1:"inverter_out2",//操作按钮的id标签
   id2:"inverter_out2_value",//输出值的id标签
   color1:"red",//按钮点击1次时的按钮输出色
   color2:"#707070",//按钮点击2次时的按钮输出色

   write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
   read_value2: async function () {
                                   let value = await eel.read_plc(this.name)();
                                   now_run = ob.content + " : " + value.toPrecision(2);
                                   alertRun_onoff();
                                   stampTime();
                                   run_alert();
                                   document.getElementById(ob.id2).value=value.toPrecision(2);
                                          },

   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };

var Rob_H_ob= {
content:" Rob_H横旋轴运行",
name:".bRobot01_Foward",//PLC中的变量名

id:"Rob_H_run",//html中的id标签
color1:"red",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_Rob_H = 1},
count2: function()  {count_Rob_H = 0},
read_value  :async function() {
                        let value = await eel.read_plc(this.name)();
                        if (value == true){ this.write_color1() };
                        if (value == false){ this.write_color2();
                                              };
                        },

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1;},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
                             };

var Rob_V_ob= {
content:" Rob_V竖旋轴运行",
name:".bRobot00_Foward",//PLC中的变量名

id:"Rob_V_run",//html中的id标签
color1:"red",//按钮点击1次时的按钮输出色
color2:"#707070",//按钮点击2次时的按钮输出色

count1: function()  {count_Rob_V = 1},
count2: function()  {count_Rob_V = 0},
read_value  :async function() {
                        let value = await eel.read_plc(this.name)();
                        if (value == true){ this.write_color1() };
                        if (value == false){ this.write_color2();
                                              };
                        },

write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1;},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2
                             };





//现场：转台，Robot，制动器电源
var power_rob03_ob= {
content:" robot03驱动器供电",
name:".bControlWord_Turntable[3]",//PLC中的变量名
id:"power_rob03",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob03 = 1},
count2: function()  {count_power_rob03 = 0},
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

var power_rob05_ob= {
content:" robot05驱动器供电",
name:".bControlWord_Robot[1]",//PLC中的变量名
id:"power_rob05",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob05 = 1},
count2: function()  {count_power_rob05 = 0},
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

var power_rob10_ob= {
content:" robot10驱动器供电",
name:".bControlWord_Robot[2]",//PLC中的变量名
id:"power_rob10",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob10 = 1},
count2: function()  {count_power_rob10 = 0},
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

var power_rob15_ob= {
content:" robot15驱动器供电",
name:".bControlWord_Robot[0]",//PLC中的变量名
id:"power_rob15",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob15 = 1},
count2: function()  {count_power_rob15 = 0},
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

var power_rob_shift_ob= {
content:" robot_shift悬臂驱动器供电",
name:".bControlWord_Robot[10]",//PLC中的变量名
id:"power_rob_shift",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob_shift = 1},
count2: function()  {count_power_rob_shift = 0},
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

var power_rob_V_ob= {
content:" robot_V竖旋驱动器供电",
name:".bControlWord_Robot[8]",//PLC中的变量名
id:"power_rob_V",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob_V = 1},
count2: function()  {count_power_rob_V = 0},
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

var power_rob_H_ob= {
content:" robot_H横旋驱动器供电",
name:".bControlWord_Robot[9]",//PLC中的变量名
id:"power_rob_H",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_rob_H = 1},
count2: function()  {count_power_rob_H = 0},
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

var power_turnner_ob= {
content:" 转台驱动器供电",
name:".bControlWord_Turntable[1]",//PLC中的变量名
id:"power_turnner",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_turnner = 1},
count2: function()  {count_power_turnner = 0},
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

var power_break10_ob= {
content:" robot10制动器器供电",
name:".bControlWord_Robot[7]",//PLC中的变量名
id:"power_break10",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_break10 = 1},
count2: function()  {count_power_break10 = 0},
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

var power_break15_ob= {
content:" robot15制动器器供电",
name:".bControlWord_Robot[6]",//PLC中的变量名
id:"power_break15",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_break15 = 1},
count2: function()  {count_power_break15 = 0},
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

var power_break_turnner_ob= {
content:" 转台制动器供电",
name:".bControlWord_Turntable[2]",//PLC中的变量名
id:"power_break_turnner",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_power_break_turnner = 1},
count2: function()  {count_power_break_turnner = 0},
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

var power_homing_sensor_ob= {
content:" 转台0位传感器供电",
name1:".bzero_table",//PLC中的变量名
name:".bControlWord_Turntable[3]",//PLC中的变量名
id:"zero_sensor",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_homing_sensor = 1},
count2: function()  {count_homing_sensor = 0},
read_value  :async function() {
                        let value = await eel.read_plc(this.name)();
                        if (value == true){ this.write_color1() };
                        if (value == false){ this.write_color2();
                                              };
                        },

write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name1, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

 };

var power_180_sensor_ob= {
content:" 转台180°位传感器供电",
name1:".b180_table",//PLC中的变量名
name:".bControlWord_Turntable[6]",//PLC中的变量名
id:"180_sensor",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色

count1: function()  {count_180_sensor = 1},
count2: function()  {count_180_sensor = 0},
read_value  :async function() {
                        let value = await eel.read_plc(this.name)();
                        if (value == true){ this.write_color1() };
                        if (value == false){ this.write_color2();
                                              };
                        },

write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name1, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

 };




var power_stopper_up_ob= {
content:" 停车器升起",
name1:".bman_up",//PLC中的变量名
name:".bstopper_up",//PLC中的变量名
id:"stopper_up",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色


write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name1, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

 };

var power_stopper_down_ob= {
content:" 停车器下落",
name1:".bman_down",//PLC中的变量名
name:".bstopper_down",//PLC中的变量名
id:"stopper_down",//html中的id标签
color1:"#00FF00",//按钮点击1次时的按钮输出色
color2:"#F0F0F0",//按钮点击2次时的按钮输出色


write_value1:function() {eel.write_plc(this.name1, 1)},//按钮点击1次时：输出color1
write_value2:function() {eel.write_plc(this.name1, 0)},//按钮点击2次时：输出color2

write_color1:function()
{document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
write_color2:function()
{document.getElementById(this.id).style.backgroundColor=this.color2},//按钮点击2次时：输出color2

 };