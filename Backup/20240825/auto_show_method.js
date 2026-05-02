//"洗车流程动态显示"对象方法调用:


function click_button_step1() {
                              {step1_ob.write_color1()};
                              {setTimeout(function(){step1_ob.write_color2()},500)};
                              {step1_ob.write_value1()};
                              {step1_ob.read_value()};
                              };


function click_button_step2() {
                              {step2_ob.write_color1()};
                              {setTimeout(function(){step2_ob.write_color2()},500)};
                              {step2_ob.write_value1()};
                              {step2_ob.read_value()};
                              };


function click_button_step3() {
                              {step3_ob.write_color1()};
                              {setTimeout(function(){step3_ob.write_color2()},500)};
                              {step3_ob.write_value1()};
                              {step3_ob.read_value()};
                              };

function click_button_step4() {
                              {step4_ob.write_color1()};
                              {setTimeout(function(){step4_ob.write_color2()},500)};
                              {step4_ob.write_value1()};
                              {step4_ob.read_value()};
                              };


function click_button_step5() {
                              {step5_ob.write_color1()};
                              {setTimeout(function(){step5_ob.write_color2()},500)};
                              {step5_ob.write_value1()};
                              {step5_ob.read_value()};
                              };

let count_step6=0 ;
let click_button_step6 = () =>{ count_step6 ++;
   if (count_step6==1) {
                             {step6_ob.write_value1()};
                             {step6_ob.read_value()};
                    };
  if (count_step6==2) {
                             {count_step6=0};
                             {step6_ob.write_value2()};
                             {step6_ob.read_value()};
                      };
                         };