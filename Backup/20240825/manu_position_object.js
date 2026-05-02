//"手动定位"对象:



var robot15_man_position_ob= {
   content:"rob15手动定位",
   name:".bRobot15Positioning_Manual",//PLC中的Bool变量名
   name2:".wManPosition_Robot15",//PLC中的Bool变量名
   id1:"rob15-position",//操作按钮的id标签
   id2:"rob15_value",//操作数的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

   count1: function()  {count_man_robot15 = 1},
   count2: function()  {count_man_robot15 = 0},
   read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name, 0)},//按钮复位时：输出0
   write_value3:function() {let v_number=Number(document.getElementById(this.id2).value);
                            //alert(v_number);
                            eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输出
   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };

var robot10_man_position_ob= {
   content:"rob10手动定位",
   name:".bRobot10Positioning_Manual",//PLC中的Bool变量名
   name2:".wManPosition_Robot10",//PLC中的Bool变量名
   id1:"rob10-position",//操作按钮的id标签
   id2:"rob10_value",//操作数的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

   count1: function()  {count_man_robot10 = 1},
   count2: function()  {count_man_robot10 = 0},
   read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                          };
                                    },

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name, 0)},//按钮复位时：输出0
   write_value3:function() {let v_number=Number(document.getElementById(this.id2).value);
                            //alert(v_number);
                            eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输出
   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };
var robot05_man_position_ob= {
   content:"rob05手动定位",
   name:".bRobot05Positioning_Manual",//PLC中的Bool变量名
   name2:".wManPosition_Robot05",//PLC中的Bool变量名
   id1:"rob05-position",//操作按钮的id标签
   id2:"rob05_value",//操作数的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

   count1: function()  {count_man_robot05 = 1},
   count2: function()  {count_man_robot05 = 0},
   read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                           };
                                    },

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name, 0)},//按钮复位时：输出0
   write_value3:function() {let v_number=Number(document.getElementById(this.id2).value);
                            //alert(v_number);
                            eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输出
   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };

var robot03_man_position_ob= {
   content:"rob03手动定位",
   name:".bRobot03Positioning_Manual",//PLC中的Bool变量名
   name2:".wManPosition_Robot03",//PLC中的Bool变量名
   id1:"rob03-position",//操作按钮的id标签
   id2:"rob03_value",//操作数的id标签
   color1:"#00FF00",//按钮点击1次时的按钮输出色
   color2:"	#707070",//按钮点击2次时的按钮输出色

   count1: function()  {count_man_robot03 = 1},
   count2: function()  {count_man_robot03 = 0},
   read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){ this.write_color1() };
                                    if (value == false){ this.write_color2();
                                                         };
                                    },

   write_value1:function() {eel.write_plc(this.name, 1)},//按钮点击1次时：输出1
   write_value2:function() {eel.write_plc(this.name, 0)},//按钮复位时：输出0
   write_value3:function() {let v_number=Number(document.getElementById(this.id2).value);
                            //alert(v_number);
                            eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输出
   write_color1:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
   write_color2:function()
        {document.getElementById(this.id1).style.backgroundColor=this.color2},//按钮复位时：输出color2

                 };



//"手动定位"方法:


let count_man_robot15=0 ;
let click_button_man_robot15 = () =>{ count_man_robot15 ++;
   if (count_man_robot15==1) {
                              {robot15_man_position_ob.write_value3()};
                              {robot15_man_position_ob.write_value1()};
                              {robot15_man_position_ob.read_value()};
                    };
  if (count_man_robot15==2) {
                            {count_man_robot15 =0};
                            {robot15_man_position_ob.write_value2()};
                            {robot15_man_position_ob.read_value()};
                              };

                                      };

let count_man_robot10=0 ;
let click_button_man_robot10 = () =>{ count_man_robot10 ++;
   if (count_man_robot10==1) {
                              {robot10_man_position_ob.write_value3()};
                              {robot10_man_position_ob.write_value1()};
                              {robot10_man_position_ob.read_value()};
                    };
  if (count_man_robot10==2) {
                            {count_man_robot10 =0};
                            {robot10_man_position_ob.write_value2()};
                            {robot10_man_position_ob.read_value()};
                              };

                                      };

let count_man_robot05=0 ;
let click_button_man_robot05 = () =>{ count_man_robot05 ++;
   if (count_man_robot05==1) {
                              {robot05_man_position_ob.write_value3()};
                              {robot05_man_position_ob.write_value1()};
                              {robot05_man_position_ob.read_value()};
                    };
  if (count_man_robot05==2) {
                            {count_man_robot05 =0};
                            {robot05_man_position_ob.write_value2()};
                            {robot05_man_position_ob.read_value()};
                              };

                                      };


let count_man_robot03=0;
let click_button_man_robot03 = () =>{ count_man_robot03 ++;
   if (count_man_robot03==1) {
                              {robot03_man_position_ob.write_value3()};
                              {robot03_man_position_ob.write_value1()};
                              {robot03_man_position_ob.read_value()};
                    };
  if (count_man_robot03==2) {
                            {count_man_robot03 =0};
                            {robot03_man_position_ob.write_value2()};
                            {robot03_man_position_ob.read_value()};
                              };

                                      };

