//手动给电/掉电：资源类对象：
//现场：水阀电源let count_water_valve1=0;
var water_valve1_ob= {
       content:" 1#高压水阀：",
       //name:".bControlWord2_Supplements[9]",//PLC中的变量名
       name:".bControlWord2_Supplements[9]",//PLC中的变量名
       id:"#water_valve1",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_water_valve1 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_water_valve1 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_water_valve1 ++;
                                if (count_water_valve1==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_water_valve1==2) {

                                                         count_water_valve1=0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_water_valve2=0;
var water_valve2_ob= {
       content:" 2#高压水阀：",
       name:".bControlWord2_Supplements[10]",//PLC中的变量名
       id:"#water_valve2",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_water_valve2 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_water_valve2 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_water_valve2 ++;
                                if (count_water_valve2==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_water_valve2==2) {

                                                         count_water_valve2 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_water_valve3=0;
var water_valve3_ob= {
       content:" 3#高压水阀：",
       name:".bControlWord2_Supplements[11]",//PLC中的变量名
       id:"#water_valve3",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_water_valve3 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_water_valve3 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_water_valve3 ++;
                                if (count_water_valve3==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_water_valve3==2) {

                                                         count_water_valve3 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_water_valve4=0;
var water_valve4_ob= {
       content:" 4#高压水阀：",
       name:".bControlWord2_Supplements[12]",//PLC中的变量名
       id:"#water_valve4",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_water_valve4 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_water_valve4 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_water_valve4 ++;
                                if (count_water_valve4==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_water_valve4==2) {

                                                         count_water_valve4 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_water_inject=0;
var water_inject_ob= {
       content:" 水箱补水阀：",
       name:".bControlWord1_Supplements[4]",//PLC中的变量名
       id:"#water_inject",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_water_inject =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_water_inject =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_water_inject ++;
                                if (count_water_inject==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_water_inject==2) {

                                                         count_water_inject =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_bump_inject1=0;
var bump_inject1_ob= {
       content:" 高压水泵进水阀：",
       name:".bControlWord1_Supplements[5]",//PLC中的变量名
       id:"#bump_inject1",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_bump_inject1 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_bump_inject1 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_bump_inject1 ++;
                                if (count_bump_inject1==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_bump_inject1==2) {

                                                         count_bump_inject1 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：高压气阀电源
let count_air_valve1=0;
var air_valve1_ob= {
       content:" 1#高压气阀：",
       name:".bControlWord2_Supplements[1]",//PLC中的变量名
       id:"#air_valve1",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve1 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve1 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve1 ++;
                                if (count_air_valve1==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve1==2) {

                                                         count_air_valve1 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_valve2=0;
var air_valve2_ob= {
       content:" 2#高压气阀：",
       name:".bControlWord2_Supplements[2]",//PLC中的变量名
       id:"#air_valve2",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve2 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve2 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve2 ++;
                                if (count_air_valve2==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve2==2) {

                                                         count_air_valve2 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_valve3=0;
var air_valve3_ob= {
       content:" 3#高压气阀：",
       name:".bControlWord2_Supplements[3]",//PLC中的变量名
       id:"#air_valve3",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve3 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve3 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve3 ++;
                                if (count_air_valve3==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve3==2) {

                                                         count_air_valve3 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_valve4=0;
var air_valve4_ob= {
       content:" 4#高压气阀：",
       name:".bControlWord2_Supplements[4]",//PLC中的变量名
       id:"#air_valve4",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve4 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve4 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve4 ++;
                                if (count_air_valve4==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve4==2) {

                                                         count_air_valve4 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_valve6=0;
var air_valve6_ob= {
       content:" 6#清除剩水高压气阀：",
       name:".bControlWord2_Supplements[6]",//PLC中的变量名
       id:"#air_valve6",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve6 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve6 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve6 ++;
                                if (count_air_valve6==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve6==2) {

                                                         count_air_valve6 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_valve8=0;
var air_valve8_ob= {
       content:" 8#吹干传感器高压气阀：",
       name:".bControlWord2_Supplements[8]",//PLC中的变量名
       id:"#air_valve8",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_valve8 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_valve8 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_valve8 ++;
                                if (count_air_valve8==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_valve8==2) {

                                                         count_air_valve8 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：泡沫机
let count_foam_in=0;
var foam_in_ob= {
       content:"泡沫机输入供电：电源&进水&7#气阀进气",
       name:".bControlWord2_Supplements[7]",//PLC中的变量名
       id:"#foam_in",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_foam_in =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_foam_in =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_foam_in ++;
                                if (count_foam_in==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_foam_in==2) {

                                                         count_foam_in =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_foam_out=0;
var foam_out_ob= {
       content:"泡沫机输出供电：5#气阀出液",
       name:".bControlWord2_Supplements[5]",//PLC中的变量名
       id:"#foam_out",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_foam_out =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_foam_out =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_foam_out ++;
                                if (count_foam_out==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_foam_out==2) {

                                                         count_foam_out =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：空压机，水泵变频器
let count_low_water1=0;
var low_water1_ob= {
       content:" 增压供水泵供电",
       name:".bControlWord1_Supplements[6]",//PLC中的变量名
       id:"#low_water1",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_low_water1 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_low_water1 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_low_water1 ++;
                                if (count_low_water1==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_low_water1==2) {

                                                         count_low_water1 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_high_water=0;
var high_water_ob= {
       content:" 高压水泵变频器供电",
       name:".bControlWord1_Supplements[1]",//PLC中的变量名
       id:"#high_water",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_high_water =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_high_water =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_high_water ++;
                                if (count_high_water==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_high_water==2) {

                                                         count_high_water =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_air_press=0;
var air_press_ob= {
       content:"空压机供电",
       name:".bControlWord1_Supplements[7]",//PLC中的变量名
       id:"#air_press",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_air_press =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_air_press =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_air_press ++;
                                if (count_air_press==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_air_press==2) {

                                                         count_air_press =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：Robot，制动器电源
let count_power_rob03=0;
var power_rob03_ob= {
       content:"Robot03驱动器供电",
       name:".bControlWord_Robot[3]",//PLC中的变量名
       id:"#power_rob03",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob03 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob03 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob03 ++;
                                if (count_power_rob03==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob03==2) {

                                                         count_power_rob03 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob05=0;
var power_rob05_ob= {
       content:"Robot05驱动器供电",
       name:".bControlWord_Robot[1]",//PLC中的变量名
       id:"#power_rob05",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob05 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob05 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob05 ++;
                                if (count_power_rob05==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob05==2) {

                                                         count_power_rob05 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob10=0;
var power_rob10_ob= {
       content:"Robot10驱动器供电",
       name:".bControlWord_Robot[2]",//PLC中的变量名
       id:"#power_rob10",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob10 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob10 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob10 ++;
                                if (count_power_rob10==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob10==2) {

                                                         count_power_rob10 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_break10=0;
var power_break10_ob= {
       content:"Robot10制动器供电",
       name:".bControlWord_Robot[7]",//PLC中的变量名
       id:"#power_break10",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_break10 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_break10 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_break10 ++;
                                if (count_power_break10==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_break10==2) {

                                                         count_power_break10 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob15=0;
var power_rob15_ob= {
       content:"Robot15驱动器供电",
       name:".bControlWord_Robot[0]",//PLC中的变量名
       id:"#power_rob15",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob15 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob15 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob15 ++;
                                if (count_power_rob15==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob15==2) {

                                                         count_power_rob15 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_break15=0;
var power_break15_ob= {
       content:"Robot15制动器供电",
       name:".bControlWord_Robot[6]",//PLC中的变量名
       id:"#power_break15",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_break15 =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_break15 =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_break15 ++;
                                if (count_power_break15==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_break15==2) {

                                                         count_power_break15 =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob_H=0;
var power_rob_H_ob= {
       content:"Robot_H横旋驱动器供电",
       name:".bControlWord_Robot[10]",//PLC中的变量名
       id:"#power_rob_H",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob_H =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob_H =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob_H ++;
                                if (count_power_rob_H==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob_H==2) {

                                                         count_power_rob_H =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob_V=0;
var power_rob_V_ob= {
       content:"Robot_V竖旋驱动器供电",
       name:".bControlWord_Robot[8]",//PLC中的变量名
       id:"#power_rob_V",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob_V =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob_V =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob_V ++;
                                if (count_power_rob_V==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob_V==2) {

                                                         count_power_rob_V =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_rob_shift=0;
var power_rob_shift_ob= {
       content:"Robot_shift摇臂驱动器供电",
       name:".bControlWord_Robot[9]",//PLC中的变量名
       id:"#power_rob_shift",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_rob_shift =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_rob_shift =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_rob_shift ++;
                                if (count_power_rob_shift==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_rob_shift==2) {

                                                         count_power_rob_shift =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：转台、制动器、寻零传感器电源
let count_power_turnner=0;
var power_turnner_ob= {
       content:"转台变频器供电",
       name:".bControlWord_Turntable[1]",//PLC中的变量名
       id:"#power_turnner",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_turnner =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_turnner =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_turnner ++;
                                if (count_power_turnner==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_turnner==2) {

                                                         count_power_turnner =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_power_break_turnner=0;
var power_break_turnner_ob= {
       content:"转台制动器供电",
       name:".bControlWord_Turntable[2]",//PLC中的变量名
       id:"#power_break_turnner",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_power_break_turnner =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_power_break_turnner =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_power_break_turnner ++;
                                if (count_power_break_turnner==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_power_break_turnner==2) {

                                                         count_power_break_turnner =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_homing_sensor=0;
var homing_sensor_ob= {
       content:"转台0位传感器供电",
       name:".bControlWord_Turntable[3]",//PLC中的变量名
       id:"#homing_sensor",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_homing_sensor =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_homing_sensor =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_homing_sensor ++;
                                if (count_homing_sensor==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_homing_sensor==2) {

                                                         count_homing_sensor =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_180_sensor=0;
var sensor_180_ob= {
       content:"转台180°位传感器供电",
       name:".bControlWord_Turntable[6]",//PLC中的变量名
       id:"#sensor_180",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_180_sensor =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_180_sensor =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_180_sensor ++;
                                if (count_180_sensor==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_180_sensor==2) {

                                                         count_180_sensor =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：挡车器升降
let count_stopper_up=0;
var stopper_up_ob= {
       content:"挡车器升起",
       name:".bstopper_up",//PLC中的变量名
       id:"#stopper_up",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_stopper_up =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_stopper_up =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_stopper_up ++;
                                if (count_stopper_up==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_stopper_up==2) {

                                                         count_stopper_up =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_stopper_down=0;
var stopper_down_ob= {
       content:"挡车器下降",
       name:".bstopper_down",//PLC中的变量名
       id:"#stopper_down",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_stopper_down =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_stopper_down =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_stopper_down ++;
                                if (count_stopper_down==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_stopper_down==2) {

                                                         count_stopper_down =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//现场：挡车器灯电源
let count_Light_On=0;
var Light_On_ob= {
       content:"挡车器灯亮",
       name:".bLight_On",//PLC中的变量名
       id:"#Light_On",//html中的id标签

       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_Light_On =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Light_On =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Light_On ++;
                                if (count_Light_On==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Light_On==2) {

                                                         count_Light_On =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};
