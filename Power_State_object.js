// 电源状态
var Power_State_ob= {
       content:"电源状态",
       name:".bRead_Ib_Value",//PLC中的变量名
       id:"#Power_State",//html中的id标签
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
                             Sum_Active_Energy_ob.read_value();
                             Once_Active_Energy_ob.read_value();
                             Ua_Value_ob.read_value();
                             Ub_Value_ob.read_value();
                             Uc_Value_ob.read_value();
                             Uab_Value_ob.read_value();
                             Uac_Value_ob.read_value();
                             Ubc_Value_ob.read_value();
                             Ia_Value_ob.read_value();
                             Ib_Value_ob.read_value();
                             Ic_Value_ob.read_value();

                      }  ,

  };
// 用电量
var Sum_Active_Energy_ob= {
       content:"总计用电量 单位：kwh",
       name:".wValue_Sum_ActiveEnergy",//PLC中的变量名
       id:"#Sum_Active_Energy",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Once_Active_Energy_ob= {
       content:"本次用电量 单位：kwh",
       name:".wValue_Once_ActiveEnergy",//PLC中的变量名
       id:"#Once_Active_Energy",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

// 电压值
var Ua_Value_ob= {
       content:"A相输入电压 单位：V",
       name:".wValue_Ua_Value",//PLC中的变量名
       id:"#Ua_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Ub_Value_ob= {
       content:"B相输入电压 单位：V",
       name:".wValue_Ub_Value",//PLC中的变量名
       id:"#Ub_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Uc_Value_ob= {
       content:"C相输入电压 单位：V",
       name:".wValue_Uc_Value",//PLC中的变量名
       id:"#Uc_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Uab_Value_ob= {
       content:"AB相输入电压 单位：V",
       name:".wValue_Uab_Value",//PLC中的变量名
       id:"#Uab_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Uac_Value_ob= {
       content:"AC相输入电压 单位：V",
       name:".wValue_Uac_Value",//PLC中的变量名
       id:"#Uac_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

var Ubc_Value_ob= {
       content:"BC相输入电压 单位：V",
       name:".wValue_Ubc_Value",//PLC中的变量名
       id:"#Ubc_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

// 电流值
var Ia_Value_ob= {
       content:"A相输入电流 单位：A",
       name:".wValue_Ia_Value",//PLC中的变量名
       id:"#Ia_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(3)) },
};

var Ib_Value_ob= {
       content:"B相输入电流 单位：A",
       name:".wValue_Ib_Value",//PLC中的变量名
       id:"#Ib_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(3)) },
};

var Ic_Value_ob= {
       content:"C相输入电流 单位：A",
       name:".wValue_Ic_Value",//PLC中的变量名
       id:"#Ic_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(3)) },
};