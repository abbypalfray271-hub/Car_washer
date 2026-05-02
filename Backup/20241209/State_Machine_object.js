//Controller_State
var Controller_State_ob= {
       content:"控制器状态",
       name:".State_Machine",//PLC中的变量名
       id:"#Controller_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16))},

};

//State_EL1809_1002:状态,init,op
var EL1809_1002_State_ob= {
       content:"EL1809_1002状态",
       name:".State_EL1809_1002",//PLC中的变量名
       id:"#EL1809_1002_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL1809_1002_init_ob= {
       content:"EL1809_1002切换init状态",
       name:".StartInit_EL1809_1002",//PLC中的变量名
       id:"#EL1809_1002_init",//html中的id标签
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

var EL1809_1002_op_ob= {
       content:"EL1809_1002切换op状态",
       name:".StartOp_EL1809_1002",//PLC中的变量名
       id:"#EL1809_1002_op",//html中的id标签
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

//State_EL1809_1003:状态,init,op
var EL1809_1003_State_ob= {
       content:"EL1809_1003状态",
       name:".State_EL1809_1003",//PLC中的变量名
       id:"#EL1809_1003_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL1809_1003_init_ob= {
       content:"EL1809_1003切换init状态",
       name:".StartInit_EL1809_1003",//PLC中的变量名
       id:"#EL1809_1003_init",//html中的id标签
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

var EL1809_1003_op_ob= {
       content:"EL1809_1003切换op状态",
       name:".StartOp_EL1809_1003",//PLC中的变量名
       id:"#EL1809_1003_op",//html中的id标签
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

//State_EL2809_1004:状态,init,op
var EL2809_1004_State_ob= {
       content:"EL2809_1004状态",
       name:".State_EL2809_1004",//PLC中的变量名
       id:"#EL2809_1004_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL2809_1004_init_ob= {
       content:"EL2809_1004切换init状态",
       name:".StartInit_EL2809_1004",//PLC中的变量名
       id:"#EL2809_1004_init",//html中的id标签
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

var EL2809_1004_op_ob= {
       content:"EL2809_1004切换op状态",
       name:".StartOp_EL2809_1004",//PLC中的变量名
       id:"#EL2809_1004_op",//html中的id标签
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

//State_EL2809_1005:状态,init,op
var EL2809_1005_State_ob= {
       content:"EL2809_1005状态",
       name:".State_EL2809_1005",//PLC中的变量名
       id:"#EL2809_1005_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL2809_1005_init_ob= {
       content:"EL2809_1005切换init状态",
       name:".StartInit_EL2809_1005",//PLC中的变量名
       id:"#EL2809_1005_init",//html中的id标签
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

var EL2809_1005_op_ob= {
       content:"EL2809_1005切换op状态",
       name:".StartOp_EL2809_1005",//PLC中的变量名
       id:"#EL2809_1005_op",//html中的id标签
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

//State_EL3058_1006:状态,init,op
var EL3058_1006_State_ob= {
       content:"EL3058_1006状态",
       name:".State_EL3058_1006",//PLC中的变量名
       id:"#EL3058_1006_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL3058_1006_init_ob= {
       content:"EL3058_1006切换init状态",
       name:".StartInit_EL3058_1006",//PLC中的变量名
       id:"#EL3058_1006_init",//html中的id标签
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

var EL3058_1006_op_ob= {
       content:"EL3058_1006切换op状态",
       name:".StartOp_EL3058_1006",//PLC中的变量名
       id:"#EL3058_1006_op",//html中的id标签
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

//State_EL4028_1007:状态,init,op
var EL4028_1007_State_ob= {
       content:"EL4028_1007状态",
       name:".State_EL4028_1007",//PLC中的变量名
       id:"#EL4028_1007_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL4028_1007_init_ob= {
       content:"EL4028_1007切换init状态",
       name:".StartInit_EL4028_1007",//PLC中的变量名
       id:"#EL4028_1007_init",//html中的id标签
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

var EL4028_1007_op_ob= {
       content:"EL4028_1007切换op状态",
       name:".StartOp_EL4028_1007",//PLC中的变量名
       id:"#EL4028_1007_op",//html中的id标签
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

//State_EL6021_1008:状态,init,op
var EL6021_1008_State_ob= {
       content:"EL6021_1008状态",
       name:".State_EL6021_1008",//PLC中的变量名
       id:"#EL6021_1008_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL6021_1008_init_ob= {
       content:"EL6021_1008切换init状态",
       name:".StartInit_EL6021_1008",//PLC中的变量名
       id:"#EL6021_1008_init",//html中的id标签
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

var EL6021_1008_op_ob= {
       content:"EL6021_1008切换op状态",
       name:".StartOp_EL6021_1008",//PLC中的变量名
       id:"#EL6021_1008_op",//html中的id标签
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

//State_EL3054_1009:状态,init,op
var EL3054_1009_State_ob= {
       content:"EL3054_1009状态",
       name:".State_EL3054_1009",//PLC中的变量名
       id:"#EL3054_1009_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL3054_1009_init_ob= {
       content:"EL3054_1009切换init状态",
       name:".StartInit_EL3054_1009",//PLC中的变量名
       id:"#EL3054_1009_init",//html中的id标签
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

var EL3054_1009_op_ob= {
       content:"EL3054_1009切换op状态",
       name:".StartOp_EL3054_1009",//PLC中的变量名
       id:"#EL3054_1009_op",//html中的id标签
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

//State_EL3054_1010:状态,init,op
var EL3054_1010_State_ob= {
       content:"EL3054_1010状态",
       name:".State_EL3054_1010",//PLC中的变量名
       id:"#EL3054_1010_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL3054_1010_init_ob= {
       content:"EL3054_1010切换init状态",
       name:".StartInit_EL3054_1010",//PLC中的变量名
       id:"#EL3054_1010_init",//html中的id标签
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

var EL3054_1010_op_ob= {
       content:"EL3054_1010切换op状态",
       name:".StartOp_EL3054_1010",//PLC中的变量名
       id:"#EL3054_1010_op",//html中的id标签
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

//State_EL2809_1011:状态,init,op
var EL2809_1011_State_ob= {
       content:"EL2809_1011状态",
       name:".State_EL2809_1011",//PLC中的变量名
       id:"#EL2809_1011_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL2809_1011_init_ob= {
       content:"EL2809_1011切换init状态",
       name:".StartInit_EL2809_1011",//PLC中的变量名
       id:"#EL2809_1011_init",//html中的id标签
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

var EL2809_1011_op_ob= {
       content:"EL2809_1011切换op状态",
       name:".StartOp_EL2809_1011",//PLC中的变量名
       id:"#EL2809_1011_op",//html中的id标签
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

//State_EL5151_1012:状态,init,op
var EL5151_1012_State_ob= {
       content:"EL5151_1012状态",
       name:".State_EL5151_1012",//PLC中的变量名
       id:"#EL5151_1012_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL5151_1012_init_ob= {
       content:"EL5151_1012切换init状态",
       name:".StartInit_EL5151_1012",//PLC中的变量名
       id:"#EL5151_1012_init",//html中的id标签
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

var EL5151_1012_op_ob= {
       content:"EL5151_1012切换op状态",
       name:".StartOp_EL5151_1012",//PLC中的变量名
       id:"#EL5151_1012_op",//html中的id标签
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

//State_EL6751_1013:状态,init,SafeOp
var EL6751_1013_State_ob= {
       content:"EL6751_1013状态",
       name:".State_EL6751_1013",//PLC中的变量名
       id:"#EL6751_1013_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EL6751_1013_init_ob= {
       content:"EL6751_1013切换init状态",
       name:".StartInit_EL6751_1013",//PLC中的变量名
       id:"#EL6751_1013_init",//html中的id标签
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

var EL6751_1013_SafeOp_ob= {
       content:"EL6751_1013切换SafeOp状态",
       name:".StartSafeOp_EL6751_1013",//PLC中的变量名
       id:"#EL6751_1013_SafeOp",//html中的id标签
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

//State_EK1110_1014:状态,init,op
var EK1110_1014_State_ob= {
       content:"EK1110_1014状态",
       name:".State_EK1110_1014",//PLC中的变量名
       id:"#EK1110_1014_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var EK1110_1014_init_ob= {
       content:"EK1110_1014切换init状态",
       name:".StartInit_EK1110_1014",//PLC中的变量名
       id:"#EK1110_1014_init",//html中的id标签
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

var EK1110_1014_op_ob= {
       content:"EK1110_1014切换op状态",
       name:".StartOp_EK1110_1014",//PLC中的变量名
       id:"#EK1110_1014_op",//html中的id标签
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

//State_Lenze8400_1015:状态,init,op
var Lenze8400_1015_State_ob= {
       content:"Lenze8400_1015状态",
       name:".State_8400Lenze_1015",//PLC中的变量名
       id:"#Lenze8400_1015_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var Lenze8400_1015_init_ob= {
       content:"Lenze8400_1015切换init状态",
       name:".StartInit_8400Lenze_1015",//PLC中的变量名
       id:"#Lenze8400_1015_init",//html中的id标签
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

var Lenze8400_1015_op_ob= {
       content:"Lenze8400_1015切换op状态",
       name:".StartOp_8400Lenze_1015",//PLC中的变量名
       id:"#Lenze8400_1015_op",//html中的id标签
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

//State_Rob15_1016:状态,init,op
var Rob15_1016_State_ob= {
       content:"Rob15_1016状态",
       name:".State_Rob15_1016",//PLC中的变量名
       id:"#Rob15_1016_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var Rob15_1016_init_ob= {
       content:"Rob15_1016切换init状态",
       name:".StartInit_Rob15_1016",//PLC中的变量名
       id:"#Rob15_1016_init",//html中的id标签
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

var Rob15_1016_op_ob= {
       content:"Rob15_1016切换op状态",
       name:".StartOp_Rob15_1016",//PLC中的变量名
       id:"#Rob15_1016_op",//html中的id标签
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

//State_Rob05_1017:状态,init,op
var Rob05_1017_State_ob= {
       content:"Rob05_1017状态",
       name:".State_Rob05_1017",//PLC中的变量名
       id:"#Rob05_1017_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var Rob05_1017_init_ob= {
       content:"Rob05_1017切换init状态",
       name:".StartInit_Rob05_1017",//PLC中的变量名
       id:"#Rob05_1017_init",//html中的id标签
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

var Rob05_1017_op_ob= {
       content:"Rob05_1017切换op状态",
       name:".StartOp_Rob05_1017",//PLC中的变量名
       id:"#Rob05_1017_op",//html中的id标签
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

//State_Rob10_1018:状态,init,op
var Rob10_1018_State_ob= {
       content:"Rob10_1018状态",
       name:".State_Rob10_1018",//PLC中的变量名
       id:"#Rob10_1018_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var Rob10_1018_init_ob= {
       content:"Rob10_1018切换init状态",
       name:".StartInit_Rob10_1018",//PLC中的变量名
       id:"#Rob10_1018_init",//html中的id标签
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

var Rob10_1018_op_ob= {
       content:"Rob10_1018切换op状态",
       name:".StartOp_Rob10_1018",//PLC中的变量名
       id:"#Rob10_1018_op",//html中的id标签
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

//State_Rob03_1019:状态,init,op
var Rob03_1019_State_ob= {
       content:"Rob03_1019状态",
       name:".State_Rob03_1019",//PLC中的变量名
       id:"#Rob03_1019_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var Rob03_1019_init_ob= {
       content:"Rob03_1019切换init状态",
       name:".StartInit_Rob03_1019",//PLC中的变量名
       id:"#Rob03_1019_init",//html中的id标签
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

var Rob03_1019_op_ob= {
       content:"Rob03_1019切换op状态",
       name:".StartOp_Rob03_1019",//PLC中的变量名
       id:"#Rob03_1019_op",//html中的id标签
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

//State_Shift_1020:状态,init,op
var RobShift_1020_State_ob= {
       content:"RobShift_1020状态",
       name:".State_Shift_1020",//PLC中的变量名
       id:"#RobShift_1020_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var RobShift_1020_init_ob= {
       content:"RobShift_1020切换init状态",
       name:".StartInit_Shift_1020",//PLC中的变量名
       id:"#RobShift_1020_init",//html中的id标签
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

var RobShift_1020_op_ob= {
       content:"RobShift_1020切换op状态",
       name:".StartOp_Shift_1020",//PLC中的变量名
       id:"#RobShift_1020_op",//html中的id标签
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

//State_H_1021:状态,init,op
var RobH_1021_State_ob= {
       content:"RobH_1021状态",
       name:".State_H_1021",//PLC中的变量名
       id:"#RobH_1021_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var RobH_1021_init_ob= {
       content:"RobH_1021切换init状态",
       name:".StartInit_H_1021",//PLC中的变量名
       id:"#RobH_1021_init",//html中的id标签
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

var RobH_1021_op_ob= {
       content:"RobH_1021切换op状态",
       name:".StartOp_H_1021",//PLC中的变量名
       id:"#RobH_1021_op",//html中的id标签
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

//State_V_1022:状态,init,op
var RobV_1022_State_ob= {
       content:"RobV_1022状态",
       name:".State_V_1022",//PLC中的变量名
       id:"#RobV_1022_State",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text( value.toString(16));},

};

var RobV_1022_init_ob= {
       content:"RobV_1022切换init状态",
       name:".StartInit_V_1022",//PLC中的变量名
       id:"#RobV_1022_init",//html中的id标签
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

var RobV_1022_op_ob= {
       content:"RobV_1022切换op状态",
       name:".StartOp_V_1022",//PLC中的变量名
       id:"#RobV_1022_op",//html中的id标签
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


















