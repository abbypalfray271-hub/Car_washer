//转台点动、寻零
let count_table_p=0;
var table_p_ob= {
      content:" 转台正向旋转：",
       name:".bTableAcc_Manual",//PLC中的变量名
       id:"#table_p",//html中的id标签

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
                                                        count_table_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_table_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_table_p ++;
                                if (count_table_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_table_p==2) {

                                                         count_table_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_table_n=0;
var table_n_ob= {
       content:"转台反向旋转：",
       name:".bTableDcc_Manual",//PLC中的变量名
       id:"#table_n",//html中的id标签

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
                                                        count_table_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_table_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_table_n ++;
                                if (count_table_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_table_n==2) {

                                                         count_table_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_table_homing=0;
var table_homing_ob= {
       content:" 转台寻零：",
       name:".bTableHoming_Man",//PLC中的变量名
       id:"#table_homing",//html中的id标签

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
                                                        count_table_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_table_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_table_homing ++;
                                if (count_table_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_table_homing==2) {

                                                         count_table_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot15回零点、点动、寻零
let count_Rob15_zero=0;
var Rob15_zero_ob= {
       content:" Robot15快速回零点 ",
       name:".bBackZero_Robot15",//PLC中的变量名
       id:"#Rob15_zero",//html中的id标签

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
                                                        count_Rob15_zero =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob15_zero =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob15_zero ++;
                                if (count_Rob15_zero==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob15_zero==2) {

                                                         count_Rob15_zero =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob15_p=0;
var Rob15_p_ob= {
      content:"Robot15正向行走：",
       name:".bRobot15_Foward",//PLC中的变量名
       id:"#Rob15_p",//html中的id标签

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
                                                        count_Rob15_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob15_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob15_p ++;
                                if (count_Rob15_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob15_p==2) {

                                                         count_Rob15_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob15_n=0;
var Rob15_n_ob= {
      content:"Robot15反向行走：",
       name:".bRobot15_Reverse",//PLC中的变量名
       id:"#Rob15_n",//html中的id标签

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
                                                        count_Rob15_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob15_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob15_n ++;
                                if (count_Rob15_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob15_n==2) {

                                                         count_Rob15_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob15_homing=0;
var Rob15_homing_ob= {
       content:" Robot15寻零：",
       name:".bRobot15_Home",//PLC中的变量名
       id:"#Rob15_homing",//html中的id标签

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
                                                        count_Rob15_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob15_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob15_homing ++;
                                if (count_Rob15_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob15_homing==2) {

                                                         count_Rob15_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot10回零点、点动、寻零
let count_Rob10_zero=0;
var Rob10_zero_ob= {
       content:" Robot10快速回零点 ",
       name:".bBackZero_Robot10",//PLC中的变量名
       id:"#Rob10_zero",//html中的id标签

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
                                                        count_Rob10_zero =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob10_zero =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob10_zero ++;
                                if (count_Rob10_zero==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob10_zero==2) {

                                                         count_Rob10_zero =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob10_p=0;
var Rob10_p_ob= {
      content:"Robot10正向行走：",
       name:".bRobot10_Foward",//PLC中的变量名
       id:"#Rob10_p",//html中的id标签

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
                                                        count_Rob10_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob10_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob10_p ++;
                                if (count_Rob10_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob10_p==2) {

                                                         count_Rob10_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob10_n=0;
var Rob10_n_ob= {
      content:"Robot10反向行走：",
       name:".bRobot10_Reverse",//PLC中的变量名
       id:"#Rob10_n",//html中的id标签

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
                                                        count_Rob10_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob10_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob10_n ++;
                                if (count_Rob10_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob10_n==2) {

                                                         count_Rob10_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob10_homing=0;
var Rob10_homing_ob= {
       content:" Robot10寻零：",
       name:".bRobot10_Home",//PLC中的变量名
       id:"#Rob10_homing",//html中的id标签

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
                                                        count_Rob10_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob10_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob10_homing ++;
                                if (count_Rob10_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob10_homing==2) {

                                                         count_Rob10_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot05回零点、点动、寻零
let count_Rob05_zero=0;
var Rob05_zero_ob= {
       content:" Robot05快速回零点 ",
       name:".bBackZero_Robot05",//PLC中的变量名
       id:"#Rob05_zero",//html中的id标签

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
                                                        count_Rob05_zero =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob05_zero =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob05_zero ++;
                                if (count_Rob05_zero==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob05_zero==2) {

                                                         count_Rob05_zero =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob05_p=0;
var Rob05_p_ob= {
      content:"Robot05正向行走：",
       name:".bRobot05_Foward",//PLC中的变量名
       id:"#Rob05_p",//html中的id标签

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
                                                        count_Rob05_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob05_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob05_p ++;
                                if (count_Rob05_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob05_p==2) {

                                                         count_Rob05_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob05_n=0;
var Rob05_n_ob= {
       content:"Robot05反向行走：",
       name:".bRobot05_Reverse",//PLC中的变量名
       id:"#Rob05_n",//html中的id标签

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
                                                        count_Rob05_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob05_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob05_n ++;
                                if (count_Rob05_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob05_n==2) {

                                                         count_Rob05_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob05_homing=0;
var Rob05_homing_ob= {
       content:" Robot05寻零：",
       name:".bRobot05_Home",//PLC中的变量名
       id:"#Rob05_homing",//html中的id标签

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
                                                        count_Rob05_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob05_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob05_homing ++;
                                if (count_Rob05_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob05_homing==2) {

                                                         count_Rob05_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot03回零点、点动、寻零
let count_Rob03_zero=0;
var Rob03_zero_ob= {
       content:" Robot03快速回零点 ",
       name:".bBackZero_Robot03",//PLC中的变量名
       id:"#Rob03_zero",//html中的id标签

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
                                                        count_Rob03_zero =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob03_zero =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob03_zero ++;
                                if (count_Rob03_zero==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob03_zero==2) {

                                                         count_Rob03_zero =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob03_p=0;
var Rob03_p_ob= {
      content:"Robot03正向行走：",
       name:".bRobot03_Foward",//PLC中的变量名
       id:"#Rob03_p",//html中的id标签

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
                                                        count_Rob03_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob03_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob03_p ++;
                                if (count_Rob03_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob03_p==2) {

                                                         count_Rob03_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob03_n=0;
var Rob03_n_ob= {
       content:"Robot03反向行走：",
       name:".bRobot03_Reverse",//PLC中的变量名
       id:"#Rob03_n",//html中的id标签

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
                                                        count_Rob03_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob03_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob03_n ++;
                                if (count_Rob03_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob03_n==2) {

                                                         count_Rob03_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob03_homing=0;
var Rob03_homing_ob= {
       content:" Robot03寻零：",
       name:".bRobot03_Home",//PLC中的变量名
       id:"#Rob03_homing",//html中的id标签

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
                                                        count_Rob03_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob03_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob03_homing ++;
                                if (count_Rob03_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob03_homing==2) {

                                                         count_Rob03_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot_shift回零点、点动、寻零
let count_Rob_shift_zero=0;
var Rob_shift_zero_ob= {
       content:" Robot02快速回零点 ",
       name:".bBackZero_Robot02",//PLC中的变量名
       id:"#Rob_shift_zero",//html中的id标签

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
                                                        count_Rob_shift_zero =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_shift_zero =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_shift_zero ++;
                                if (count_Rob_shift_zero==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_shift_zero==2) {

                                                         count_Rob_shift_zero =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob_shift_p=0;
var Rob_shift_p_ob= {
      content:"Robot02正向行走：",
       name:".bRobot02_Foward",//PLC中的变量名
       id:"#Rob_shift_p",//html中的id标签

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
                                                        count_Rob_shift_p =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_shift_p =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_shift_p ++;
                                if (count_Rob_shift_p==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_shift_p==2) {

                                                         count_Rob_shift_p =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob_shift_n=0;
var Rob_shift_n_ob= {
       content:"Robot02反向行走：",
       name:".bRobot02_Reverse",//PLC中的变量名
       id:"#Rob_shift_n",//html中的id标签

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
                                                        count_Rob_shift_n =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_shift_n =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_shift_n ++;
                                if (count_Rob_shift_n==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_shift_n==2) {

                                                         count_Rob_shift_n =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob_shift_homing=0;
var Rob_shift_homing_ob= {
       content:" Robot02：",
       name:".bRobot02_Home",//PLC中的变量名
       id:"#Rob_shift_homing",//html中的id标签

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
                                                        count_Rob_shift_homing =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_shift_homing =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_shift_homing ++;
                                if (count_Rob_shift_homing==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_shift_homing==2) {

                                                         count_Rob_shift_homing =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//Robot_V旋转、Robot_H旋转
let count_Rob_V_run=0;
var Rob_V_run_ob= {
       content:" Robot_V旋转 ",
       name:".bRobot00_Foward",//PLC中的变量名
       id:"#Rob_V_run",//html中的id标签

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
                                                        count_Rob_V_run =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_V_run =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_V_run ++;
                                if (count_Rob_V_run==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_V_run==2) {

                                                         count_Rob_V_run =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_Rob_H_run=0;
var Rob_H_run_ob= {
       content:" Robot_H旋转 ",
       name:".bRobot01_Foward",//PLC中的变量名
       id:"#Rob_H_run",//html中的id标签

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
                                                        count_Rob_H_run =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_Rob_H_run =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_Rob_H_run ++;
                                if (count_Rob_H_run==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_Rob_H_run==2) {

                                                         count_Rob_H_run =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

    