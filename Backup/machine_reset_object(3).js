//转台：使能、复位、故障代码
let count_table_enable=0;
var table_enable_ob= {
       content:" 转台使能：",
       name:".bEnable_Lenze",//PLC中的变量名（上使能变量）
       name1:".bLenzeStateWord[7]",//PLC中的变量名（状态字，转台状态字是取反操作）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color0();

                                                           };
                                    if (value == false){
                                                         this.write_color1();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                                 $(this.id).text(value.toString(16));
                                                 },

};

//Robot03:使能、复位、故障代码
let count_robot03_enable=0;
var robot03_enable_ob= {
       content:" Robot03使能：",
       name:".bEnable_Robot03",//PLC中的变量名（上使能变量）
       name1:"bRobot03_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));
                                    },

};

//Robot05:使能、复位、故障代码
let count_robot05_enable=0;
var robot05_enable_ob= {
       content:" Robot05使能：",
       name:".bEnable_Robot05",//PLC中的变量名（上使能变量）
       name1:".bRobot05_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};

//Robot10:使能、复位、故障代码
let count_robot10_enable=0;
var robot10_enable_ob= {
       content:" Robot10使能：",
       name:".bEnable_Robot10",//PLC中的变量名（上使能变量）
       name1:".bRobot10_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};

//Robot15:使能、复位、故障代码
let count_robot15_enable=0;
var robot15_enable_ob= {
       content:" Robot15使能：",
       name:".bEnable_Robot15",//PLC中的变量名（上使能变量）
       name1:".bRobot15_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};

//Robot_V:使能、复位、故障代码
let count_robot00_enable=0;
var robot_V_enable_ob= {
       content:" Robot_V使能：",
       name:".bEnable_Robot00",//PLC中的变量名（上使能变量）
       name1:".bRobot00_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};

//Robot_H:使能、复位、故障代码
let count_robot01_enable=0;
var robot_H_enable_ob= {
       content:" Robot_H使能：",
       name:".bEnable_Robot01",//PLC中的变量名（上使能变量）
       name1:".bRobot01_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};

//Robot_shift:使能、复位、故障代码
let count_robot02_enable=0;
var robot_shift_enable_ob= {
       content:" Robot_shift使能：",
       name:".bEnable_Robot02",//PLC中的变量名（上使能变量）
       name1:".bRobot02_StateWord[2]",//PLC中的变量名（状态字）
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
                                    let value = await eel.read_plc(this.name1)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色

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

       read_value :async function() {
                                        let value=await eel.read_plc(this.name)();
                                        $(this.id).text(value.toString(16));},

};




