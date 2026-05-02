//高压水泵控制
//高压水泵运行、停止
let count_pump_run=0;
var pump_run_ob= {
       content:" 高压水泵运行 ",
       name:".bInvert_Run",//PLC中的变量名
       id:"#pump_run",//html中的id标签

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
                                                        count_pump_run =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_pump_run =0 //reset:点击次数
                                                           };
                                    }, //read:涂色+点击数置位

       click_button : function()
                      { count_pump_run ++;
                                if (count_pump_run==1) {
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_pump_run==2) {
                                                         count_pump_run =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

var pump_off_ob= {
       content:" 高压水泵停止 ",
       name:".bInvert_Stop",//PLC中的变量名
       id:"#pump_off",//html中的id标签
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

//高压水泵频率输入
let count_pump_freq=0;
var pump_freq_in_ob= {
       content:" 高压水泵频率输入 ",
       name:".bInvert_FreqIn",//PLC中的变量名
       name2:".wInvert_FreqIn",//PLC中的Bool变量名
       id:"pump_freq_in",//html中的id标签
       id2:"pump_freq_in_value",//操作数的id标签
       color1:"#00FF00",//绿色
       color0:"#FFFFFF",//原色:白色


       write_value0:function() { eel.write_plc(this.name, 0) },
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value3:function() { let v_number=Number(document.getElementById(this.id2).value);
                                 eel.write_plc(this.name2, v_number);
                             },//按钮点击1次时：输入值输出

       write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color0:function()
        {document.getElementById(this.id).style.backgroundColor=this.color0},//按钮复位时：输出color0

       read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();
                                                        count_pump_freq =1
                                                           };
                                    if (value == false){
                                                         this.write_color0();
                                                         count_pump_freq =0 //reset:点击次数
                                                           };
                                    }, //read:涂色+点击数置位

       click_button :  function()
                      { count_pump_freq ++;
                                if (count_pump_freq==1) {
                                       this.write_value3();
                                       this.write_value1();
                                       this.read_value()
                                                };
                                if (count_pump_freq==2) {
                                                         count_pump_freq =0 ;//reset:点击次数
                                                         this.write_value0();
                                                         this.read_value()
                                                  }

                      }  ,  //点击后:必求反馈

};

//高压泵当前运行频率
var pump_freq_out_ob= {
       content:" 高压泵当前运行频率 ",
       name:".bInvert_FreqOut",//PLC中的变量名
       name2:".wInvert_FreqOut",//PLC中的变量名
       id:"pump_freq_out",//html中的id标签
       id2:"pump_freq_out_value",//操作数的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color0:function()
        {document.getElementById(this.id).style.backgroundColor=this.color0},//按钮复位时：输出color0

       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },

       read_value :async function() {   let value = await eel.read_plc(this.name2)();
                                        document.getElementById(this.id2).value( value.toString(16));},

       click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();
                              this.read_value();
                      }  ,
       click_button_up : function()
                      {
                             this.write_color0();
                             this.write_value0();
                      }  ,

  };

//高压水当前压力
var Water_Pressure_ob= {
       content:"高压水当前压力",
       name:".iPressure",//PLC中的变量名
       id:"#Water_Pressure",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};