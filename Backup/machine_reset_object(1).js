//转台：使能、复位、故障代码
let count_table_enable=0;
var table_enable_ob= {
       content:" 转台使能：",
       name:".bEnable_Lenze",//PLC中的变量名
       id:"#table_enable",//html中的id标签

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
                                                        count_table_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_table_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_table_enable ++;
                                if (count_table_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_table_enable==2) {

                                                         count_table_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var table_reset_ob= {
       content:"转台复位",
       name:".bReset_Lenze",//PLC中的变量名
       id:"#table_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();

                              this.write_value1();


                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var turnner_error_data_ob= {
       content:"转台故障代码",
       name:".table_Error_code",//PLC中的变量名
       id:"#turnner_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot03:使能、复位、故障代码
let count_robot03_enable=0;
var robot03_enable_ob= {
       content:" Robot03使能：",
       name:".bEnable_Robot03",//PLC中的变量名
       id:"#robot03_enable",//html中的id标签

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
                                                        count_robot03_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot03_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot03_enable ++;
                                if (count_robot03_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot03_enable==2) {

                                                         count_robot03_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot03_reset_ob= {
       content:"Robot03复位",
       name:".bReset_Robot03",//PLC中的变量名
       id:"#robot03_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot03_error_data_ob= {
       content:"Robot03故障代码",
       name:".Robot03_Error_code",//PLC中的变量名
       id:"#robot03_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot05:使能、复位、故障代码
let count_robot05_enable=0;
var robot05_enable_ob= {
       content:" Robot05使能：",
       name:".bEnable_Robot05",//PLC中的变量名
       id:"#robot05_enable",//html中的id标签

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
                                                        count_robot05_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot05_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot05_enable ++;
                                if (count_robot05_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot05_enable==2) {

                                                         count_robot05_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot05_reset_ob= {
       content:"Robot05复位",
       name:".bReset_Robot05",//PLC中的变量名
       id:"#robot05_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot05_error_data_ob= {
       content:"Robot05故障代码",
       name:".Robot05_Error_code",//PLC中的变量名
       id:"#robot05_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot10:使能、复位、故障代码
let count_robot10_enable=0;
var robot10_enable_ob= {
       content:" Robot10使能：",
       name:".bEnable_Robot10",//PLC中的变量名
       id:"#robot10_enable",//html中的id标签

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
                                                        count_robot10_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot10_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot10_enable ++;
                                if (count_robot10_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot10_enable==2) {

                                                         count_robot10_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot10_reset_ob= {
       content:"Robot10复位",
       name:".bReset_Robot10",//PLC中的变量名
       id:"#robot10_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot10_error_data_ob= {
       content:"Robot10故障代码",
       name:".Robot10_Error_code",//PLC中的变量名
       id:"#robot10_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot15:使能、复位、故障代码
let count_robot15_enable=0;
var robot15_enable_ob= {
       content:" Robot15使能：",
       name:".bEnable_Robot15",//PLC中的变量名
       id:"#robot15_enable",//html中的id标签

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
                                                        count_robot15_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot15_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot15_enable ++;
                                if (count_robot15_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot15_enable==2) {

                                                         count_robot15_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot15_reset_ob= {
       content:"Robot15复位",
       name:".bReset_Robot15",//PLC中的变量名
       id:"#robot15_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot15_error_data_ob= {
       content:"Robot15故障代码",
       name:".Robot15_Error_code",//PLC中的变量名
       id:"#robot15_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot_V:使能、复位、故障代码
let count_robot00_enable=0;
var robot_V_enable_ob= {
       content:" Robot_V使能：",
       name:".bEnable_Robot00",//PLC中的变量名
       id:"#robot_V_enable",//html中的id标签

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
                                                        count_robot00_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot00_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot00_enable ++;
                                if (count_robot00_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot00_enable==2) {

                                                         count_robot00_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot_V_reset_ob= {
       content:"Robot_V复位",
       name:".bReset_Robot00",//PLC中的变量名
       id:"#robot_V_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot_V_error_data_ob= {
       content:"Robot_V故障代码",
       name:".Robot00_Error_code",//PLC中的变量名
       id:"#Robot_V_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot_H:使能、复位、故障代码
let count_robot01_enable=0;
var robot_H_enable_ob= {
       content:" Robot_H使能：",
       name:".bEnable_Robot01",//PLC中的变量名
       id:"#robot_H_enable",//html中的id标签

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
                                                        count_robot01_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot01_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot01_enable ++;
                                if (count_robot01_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot01_enable==2) {

                                                         count_robot01_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot_H_reset_ob= {
       content:"Robot_H复位",
       name:".bReset_Robot01",//PLC中的变量名
       id:"#robot_H_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot_H_error_data_ob= {
       content:"Robot_H故障代码",
       name:".Robot01_Error_code",//PLC中的变量名
       id:"#Robot_H_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};

//Robot_shift:使能、复位、故障代码
let count_robot02_enable=0;
var robot_shift_enable_ob= {
       content:" Robot_shift使能：",
       name:".bEnable_Robot02",//PLC中的变量名
       id:"#robot_shift_enable",//html中的id标签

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
                                                        count_robot02_enable =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_robot02_enable =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_robot02_enable ++;
                                if (count_robot02_enable==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_robot02_enable==2) {

                                                         count_robot02_enable =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var robot_shift_reset_ob= {
       content:"Robot_shift复位",
       name:".bReset_Robot02",//PLC中的变量名
       id:"#robot_shift_reset",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                      }  ,
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

var robot_shift_error_data_ob= {
       content:"Robot_shift故障代码",
       name:".Robot02_Error_code",//PLC中的变量名
       id:"#Robot_shift_error_data",//html中的id标签

       read_value :async function() {$(this.id).value = await eel.read_plc(this.name)();},

};





/*


....................................................................................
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

*/