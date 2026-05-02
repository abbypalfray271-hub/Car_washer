//"洗车流程动态显示"对象:
var step1_ob= {
   content:"Step1:低压水冲洗车体",
   name_in:".bstep1_man",//PLC中的Bool变量名
   name:".bstep1_SystemAuto",//PLC中的Bool变量名
   id:"step1",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step1 = 1},
   count2: function()  {count_step1 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                            };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2


   };
var step2_ob= {
   content:"Step2:喷洒泡沫",
   name_in:".bstep2_man",//PLC中的Bool变量名
   name:".bstep2_SystemAuto",//PLC中的Bool变量名
   id:"step2",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step2 = 1},
   count2: function()  {count_step2 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                           };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2


   };
var step3_ob= {
   content:"Step3:泡沫浸泡，延时等待",
   name_in:".bstep3_man",//PLC中的Bool变量名
   name:".bstep3_SystemAuto",//PLC中的Bool变量名
   id:"step3",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step3 = 1},
   count2: function()  {count_step3 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                       };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2


   };
var step4_ob= {
   content:"Step4:高压水洗",
   name_in:".bstep4_man",//PLC中的Bool变量名
   name:".bstep4_SystemAuto",//PLC中的Bool变量名
   id:"step4",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step4 = 1},
   count2: function()  {count_step4 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                             };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2


   };
var step5_ob= {
   content:"Step5:风干消毒",
   name_in:".bstep5_man",//PLC中的Bool变量名
   name:".bstep5_SystemAuto",//PLC中的Bool变量名
   id:"step5",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step5 = 1},
   count2: function()  {count_step5 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                              };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2

   };

var step6_ob= {
   content:"Step6:出车",
  name_in:".bstep6_man",//PLC中的Bool变量名
   name:".bstep6_SystemAuto",//PLC中的Bool变量名
   id:"step6",//操作按钮的id标签
   color1:"#00FF00",//按钮输出色1
   color2:"black",//按钮1输出色2

   count1: function()  {count_step6 = 1},
   count2: function()  {count_step6 = 0},
   read_value  :async function() {
                                        let value = await eel.read_plc(this.name)();
                                        if (value == true){ this.write_color1() };
                                        if (value == false){ this.write_color2();
                                                               };
                                        },

   write_value1:function() {eel.write_plc(this.name_in, 1)},//按钮点击1次时：输出color1
   write_value2:function() {eel.write_plc(this.name_in, 0)},//按钮
   write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//输出color1
   write_color2:function()
        {document.getElementById(this.id).style.backgroundColor=this.color2},//输出color2
  /* shine_one:function()
        {
        this.write_color1();
        setTimeout(function(){this.write_color2()},100);
        },
   shine_all:function()
         {setInterval(function(){this.shine_one()},200); } ,
   close_shine:function()
         {clearInterval(this.shine_all);},*/

   };
