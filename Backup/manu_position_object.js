//"手动定位"对象:
//Robot15手动定位
let count_rob15-position=0;
var robot15_man_position_ob= {
       content:" Robot15手动定位 ",
       name:".bRobot15Positioning_Manual",//PLC中的变量名
       name2:".wManPosition_Robot15",//PLC中的Bool变量名
       id:"#rob15-position",//html中的id标签
       id2:"#rob15_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number($(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输入

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_rob15-position =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_rob15-position =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button :  function()
                      { count_rob15-position ++;
                                if (count_rob15-position==1) {

                                       this.write_value3();
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_rob15-position==2) {

                                                         count_rob15-position =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot03手动定位
let count_rob03-position=0;
var robot03_man_position_ob= {
       content:" Robot03手动定位 ",
       name:".bRobot03Positioning_Manual",//PLC中的变量名
       name2:".wManPosition_Robot03",//PLC中的Bool变量名
       id:"#rob03-position",//html中的id标签
       id2:"#rob03_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number($(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输入

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_rob03-position =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_rob03-position =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button :  function()
                      { count_rob03-position ++;
                                if (count_rob03-position==1) {

                                       this.write_value3();
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_rob03-position==2) {

                                                         count_rob03-position =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot05手动定位
let count_rob05-position=0;
var robot05_man_position_ob= {
       content:" Robot05手动定位 ",
       name:".bRobot05Positioning_Manual",//PLC中的变量名
       name2:".wManPosition_Robot05",//PLC中的Bool变量名
       id:"#rob05-position",//html中的id标签
       id2:"#rob05_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number($(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输入

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_rob05-position =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_rob05-position =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button :   function()
                      { count_rob05-position ++;
                                if (count_rob05-position==1) {

                                      this.write_value3();
                                      this.write_value1();
                                      this.read_value()
                                                };
                                if (count_rob05-position==2) {

                                                         count_rob05-position =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot10手动定位
let count_rob10-position=0;
var robot10_man_position_ob= {
       content:" Robot10手动定位 ",
       name:".bRobot10Positioning_Manual",//PLC中的变量名
       name2:".wManPosition_Robot10",//PLC中的Bool变量名
       id:"#rob10-position",//html中的id标签
       id2:"#rob10_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number($(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输入

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_rob10-position =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_rob10-position =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button :  function()
                      { count_rob10-position ++;
                                if (count_rob10-position==1) {

                                       this.write_value3();
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_rob10-position==2) {

                                                         count_rob10-position =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot_shift手动定位
let count_shift-position=0;
var robot_shift_man_position_ob= {
       content:" Robot_shift手动定位 ",
       name:".bRobot02Positioning_Manual",//PLC中的变量名
       name2:".wManPosition_Robot02",//PLC中的Bool变量名
       id:"#shift-position",//html中的id标签
       id2:"#shift_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number($(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输入

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_shift-position =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_shift-position =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button :  function()
                      { count_shift-position ++;
                                if (count_shift-position==1) {

                                       this.write_value3();
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_shift-position==2) {

                                                         count_shift-position =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};






