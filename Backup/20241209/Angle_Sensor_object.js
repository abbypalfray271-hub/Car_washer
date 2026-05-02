//倾角传感器:当前倾角值
//倾角传感器X轴：度
var Read_Angle_X_ob= {
       content:" 读倾角传感器X轴角度 ",
       name:".bRead_X_Angle",//PLC中的变量名
       name2:".X_Angle",//PLC中的Bool变量名
       id:"Read_Angle_X",//html中的id标签
       id2:"X_Angle_value",//操作数的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color0:function()
        {document.getElementById(this.id).style.backgroundColor=this.color0},//按钮复位时：输出color0

       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },

       read_value :async function() {   let value = await eel.read_plc(this.name2)();
                                        document.getElementById(this.id2).value=value.toPrecision(3);},

       click_button_down : async function()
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

//倾角传感器Y轴：度
var Read_Angle_Y_ob= {
      content:" 读倾角传感器Y轴角度 ",
       name:".bRead_Y_Angle",//PLC中的变量名
       name2:".Y_Angle",//PLC中的Bool变量名
       id:"Read_Angle_Y",//html中的id标签
       id2:"Y_Angle_value",//操作数的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color1:function()
        {document.getElementById(this.id).style.backgroundColor=this.color1},//按钮点击1次时：输出color1
       write_color0:function()
        {document.getElementById(this.id).style.backgroundColor=this.color0},//按钮复位时：输出color0

       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },

       read_value :async function() {   let value = await eel.read_plc(this.name2)();
                                        document.getElementById(this.id2).value=value.toPrecision(3);},

       click_button_down : async function()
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

