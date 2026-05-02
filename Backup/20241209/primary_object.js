
// 主菜单对象：



let count_alert=0;
var alert_on_ob= {
       content:" (报警&运行)消息:Open|Close ",

       id:"#alert_load_empty",//html中的id标签

       color0:"#00FF00",//绿色
       color1:"#FF0000",//红色

       color:function(){
                value = $(this.id).css("background-color");
                return value
                },
       logger_content0:"驱动器故障清除!",
       logger_content1:"驱动器故障报警!",

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色



       click_button : function()
                      { count_alert ++;
                                if (count_alert==1) {
                                       this. write_color1() ;
                                       empty_alert();

                                                };
                                if (count_alert==2) {

                                                          count_alert =0 ;//reset:点击次数
                                                          this. write_color0() ;
                                                          load_alert();

                                                  }

                      }  ,  //点击后:必求反馈

};

var position_data_ob= {
       content:" 原始位置数据输入 ",

       id:"#position_data",//html中的id标签
       color1:"#FF0000",//点击色:红
       color0:"#FFFFFF",//原色:白色

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色


       write_value:function() {
                                 eel.plc_data_write()
                                 this.write_color1();
                                    },



  };

let count_manual=0;
var manual_ob= {
       content:" 手动操作有效 ：",
       name:".bOperation_Man",//PLC中的变量名
       id:"#manual",//html中的id标签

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
                                                        count_manual =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_manual =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_manual ++;
                                if (count_manual==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_manual==2) {

                                                         count_manual =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_open=0;
var open_ob= {
       content:" 开机触发 ：",
       name:".bInit_all",//PLC中的变量名

       id:"#open",//html中的id标签
       color1:"#00FF00",//绿色
       color0:"#8B0000",//原色:深红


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
                                                        count_open =1
                                                        document.getElementById("init_all").style.visibility="visible";
                                                        document.getElementById("init_all").innerHTML="开机：初始化......";
                                                        document.getElementById("init_all1").style.visibility="visible";
                                                        document.getElementById("close_all").innerHTML=" ";
                                                        document.getElementById("close").style.visibility="hidden";
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_open =0 //reset:点击次数
                                                         document.getElementById("init_all").style.visibility="hidden";
                                                         document.getElementById("init_all1").style.visibility="hidden";
                                                         document.getElementById("close").style.visibility="visible";
                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_open ++;
                                if (count_open==1) {
                                        document.getElementById("init_all").style.visibility="visible";
                                        document.getElementById("init_all").innerHTML="开机：初始化......";
                                        document.getElementById("init_all1").style.visibility="visible";
                                        document.getElementById("close_all").innerHTML=" ";
                                        document.getElementById("close").style.visibility="hidden";

                                        this.write_value1();
                                        this.read_value();
                                                };

                                if (count_open==2) {
                                                        document.getElementById("init_all").style.visibility="hidden";
                                                        document.getElementById("init_all1").style.visibility="hidden";

                                                        document.getElementById("close").style.visibility="visible";

                                                         count_open =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value();
                                                  }

                      }  ,  //点击后:必求反馈
    };

let count_close=0;
var close_ob= {
       content:" 关机触发 ：",
       name:".bClose_All",//PLC中的变量名
       id:"#close",//html中的id标签
       color1:"#00FF00",//绿色
       color0:"#000000",//原色:黑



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
                                                        count_close =1
                                                        document.getElementById("close_all").style.visibility="visible";
                                                        document.getElementById("close_all").innerHTML="有序关机......";
                                                        document.getElementById("close_all1").style.visibility="visible";
                                                        document.getElementById("open").style.visibility="hidden";

                                                           };
                                    if (value == false){
                                                        this.write_color0();
                                                        count_close =0 //reset:点击次数
                                                        document.getElementById("close_all").style.visibility="hidden";
                                                        document.getElementById("close_all1").style.visibility="hidden";
                                                        document.getElementById("close_all").innerHTML=" ";
                                                        document.getElementById("open").style.visibility="visible";

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_close ++;
                                if (count_close==1) {
                                        document.getElementById("close_all").style.visibility="visible";
                                        document.getElementById("close_all").innerHTML="有序关机......";
                                        document.getElementById("close_all1").style.visibility="visible";
                                        document.getElementById("open").style.visibility="hidden";

                                        this.write_value1();
                                        this.read_value();
                                                };

                                if (count_close==2) {
                                                        document.getElementById("close_all").style.visibility="hidden";
                                                        document.getElementById("close_all1").style.visibility="hidden";
                                                        document.getElementById("close_all").innerHTML=" ";
                                                        document.getElementById("open").style.visibility="visible";

                                                         count_close =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value();
                                                  }

                      }  ,  //点击后:必求反馈
    };

var plc_run_ob= {
       content:" 启动  PLC运行 ",

       id:"#plc_run",//html中的id标签
       color1:"#FF0000",//点击色:红
       color0:"#008000",//原色:绿

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色


       write_value:function() { if(state_plc =="6,1")
                                    {eel.write_state(5, 0)}
                                    },

       click_down : function()
                             {
                              this.write_color1();
                              this.write_value();
                              load_alert();


                              },

       click_up : function()
                             {
                              this.write_color0();

                              read_plc_state();

                              },
  };
var plc_stop_ob= {
       content:" 关闭  PLC运行 ：",

       id:"#plc_stop",//html中的id标签
       color1:"#000000",//点击色:黑
       color0:"#8B0000",//原色:深红

      write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色


       write_value:function() { if(state_plc =="5,0")
                                    {eel.write_state(6, 1)}
                                    },

       click_down : function()
                             {
                              this.write_color1();
                              this.write_value();
                              load_alert();



                              },

       click_up : function()
                             {
                              this.write_color0();

                              read_plc_state();

                              },
  };
var plc_reset_ob= {
       content:" 复位  PLC运行 ：",

       id:"#plc_reset",//html中的id标签
       color1:"#000000",//点击色:黑
       color0:"#DAA520",//原色:金黄

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色


       write_value:function() { if(state_plc =="5,0")
                                    {eel.write_state(2, 1)}
                                    },

       click_down : function()
                             {
                              this.write_color1();
                              this.write_value();
                              load_alert();


                              },

       click_up : function()
                             {
                              this.write_color0();

                              read_plc_state();

                              },
  };

let count_ready=0 ;
var ready_wash_ob= {
       content:" 洗车前的准备",
       name:".bReady_Car",//PLC中的变量名
       id:"#car_in",//html中的id标签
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
                                                        count_ready =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_ready =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_ready ++;
                                if (count_ready==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_ready==2) {

                                                         count_ready =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_wash=0 ;
var wash_ob= {
       content:" 自动洗车启动",
       name:".bStart_Washing",//PLC中的变量名
       id:"#car_washing",//html中的id标签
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
                                                        count_wash =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_wash =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_wash ++;
                                if (count_wash==1) {
                                       {open_frame()};
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_wash==2) {

                                                         count_wash =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_off=0 ;
var off_wash_ob= {
       content:" 洗车后的出车准备",
       name:".bOff_Car",//PLC中的变量名
       id:"#car_out",//html中的id标签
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
                                                        count_off =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_off =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_off ++;
                                if (count_off==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_off==2) {

                                                         count_off =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

let count_emergency=0;
var emergency_ob= {
       content:" 紧急停车 Emergency 启动：动力电源切断",
       name:".bAllStop",//PLC中的变量名
       id:"#emergency",//html中的id标签
       color1:"#FF0000",//红色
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
                                                        count_emergency =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_emergency =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

        click_button : function()
                      { count_emergency ++;
                                if (count_emergency==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_emergency==2) {

                                                         count_emergency =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈




                     };

let count_pause=0 ;
var pause_ob= {
       content:" 暂停  Pause 有效 ：",
       name:".bPause",//PLC中的变量名
       id:"#pause",//html中的id标签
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
                                                        count_pause =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_pause =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_pause ++;
                                if (count_pause==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_pause==2) {

                                                         count_pause =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

                     };

var reset_ob= {
       content:" 所有驱动器:1键复位  Reset All ",
       name:".bAll_Reset",//PLC中的变量名
       id:"#all_reset",//html中的id标签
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


                      }  ,  //点击后:必求反馈
        click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,  //点

  };

let count_step_cancel=0 ;
var step_cancel_ob= {
       content:" 取消洗车程序 ：",
       name:".bstep_cancel",//PLC中的变量名
       id:"#step_cancel",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",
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
                                                        count_step_cancel =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_step_cancel =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

        click_button : function()
                      { count_step_cancel ++;
                                if (count_step_cancel==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_step_cancel==2) {

                                                         count_step_cancel =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈



   };

let count_home_all=0 ;
var home_all_ob= {
       content:" 所有运动器回0位 ：",
       name:".bHome_All",//PLC中的变量名
       id:"#bHome_All",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",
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
                                                        count_home_all =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_home_all =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位

        click_button : function()
                      { count_home_all ++;
                                if (count_home_all==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_home_all==2) {

                                                         count_home_all =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈



   };

let count_supplements_off=0 ;
var supplements_off_ob= {
       content:" (水,气)能量源关闭：Supplements Off",
       name:".bOff_supplements",//PLC中的变量名
       id:"#supplements_off",//html中的id标签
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
                                                        count_supplements_off =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_supplements_off =0 //reset:点击次数

                                                           };
                                    }, //read:涂色+点击数置位
       click_button : function()
                      { count_supplements_off ++;
                                if (count_supplements_off==1) {

                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_supplements_off==2) {

                                                         count_supplements_off =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

                     };