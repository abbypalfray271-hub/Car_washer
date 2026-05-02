// 各部分实际值
// 读一次Rob各部分实际位置值
var Rob_Actual_Position_ob= {
       content:"读一次各Rob实际位置值",
       click_button_up : function()
                      {
                             turnner_Actual_Position_ob.read_value();
                             Rob_Shift_Actual_Position_ob.read_value();
                             Rob03_Actual_Position_ob.read_value();
                             Rob05_Actual_Position_ob.read_value();
                             Rob10_Actual_Position_ob.read_value();
                             Rob15_Actual_Position_ob.read_value();
                             Distance_Rob10_Actual_Value_ob.read_value();
                             Distance_Rob05_Actual_Value_ob.read_value();
                      }  ,

  };
// 读一次Rob各部分实际转矩值
var Rob_Active_Torque_ob= {
       content:"读一次Rob各部分实际转矩值",
       click_button_up : function()
                      {
                             Rob_V_Active_Torque_ob.read_value();
                             Rob_H_Active_Torque_ob.read_value();
                             Rob_Shift_Active_Torque_ob.read_value();
                      }  ,

  };
// 各部分实际位置
var turnner_Actual_Position_ob= {
       content:"转台实际位置 单位：度",
       name:".position_360",//PLC中的变量名
       id:"#turnner_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob_Shift_Actual_Position_ob= {
       content:"Rob_Shift实际位置 单位：mm",
       name:".Robot02_PositionActualValue",//PLC中的变量名
       id:"#Rob_Shift_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob03_Actual_Position_ob= {
       content:"Rob03实际位置 单位：mm",
       name:".Robot03_PositionActualValue",//PLC中的变量名
       id:"#Rob03_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob05_Actual_Position_ob= {
       content:"Rob05实际位置 单位：mm",
       name:".Robot05_PositionActualValue",//PLC中的变量名
       id:"#Rob05_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob10_Actual_Position_ob= {
       content:"Rob10实际位置 单位：mm",
       name:".Robot10_PositionActualValue",//PLC中的变量名
       id:"#Rob10_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob15_Actual_Position_ob= {
       content:"Rob15实际位置 单位：mm",
       name:".Robot15_PositionActualValue",//PLC中的变量名
       id:"#Rob15_Actual_Position",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Distance_Rob10_Actual_Value_ob= {
       content:"Rob10离车距离 单位：mm",
       name:".Distance_Rob10",//PLC中的变量名
       id:"#Distance_Rob10_Actual_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Distance_Rob05_Actual_Value_ob= {
       content:"Rob05离车距离 单位：mm",
       name:".Distance_Rob05",//PLC中的变量名
       id:"#Distance_Rob05_Actual_Value",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

// 各部分实际转矩
var Rob_V_Active_Torque_ob= {
       content:"Rob_V实际转矩",
       name:".dRobot00_Torque",//PLC中的变量名
       id:"#Rob_V_Active_Torque",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob_H_Active_Torque_ob= {
       content:"Rob_H实际转矩",
       name:".dRobot01_Torque",//PLC中的变量名
       id:"#Rob_H_Active_Torque",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};

var Rob_Shift_Active_Torque_ob= {
       content:"Rob_V实际转矩",
       name:".dRobot02_Torque",//PLC中的变量名
       id:"#Rob_Shift_Active_Torque",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value) },
};