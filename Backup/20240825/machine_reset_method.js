//"设备复位Reset"方法:
let reset_turnner = () => {
                              {turnner_reset_ob.write_color1()};
                              {setTimeout(function(){turnner_reset_ob.write_color2()},200)};
                               {turnner_reset_ob.write_value1()};
                              } ;

let count_enable_turnner=0 ;
let click_enable_turnner = () =>{ count_enable_turnner ++;
  if (count_enable_turnner==1) {
                              {turnner_enable_ob.write_value1()};
                              {turnner_enable_ob.read_value()};
                    };
  if (count_enable_turnner==2) {
                            {count_enable_turnner =0};
                            {turnner_enable_ob.write_value2()};
                            {turnner_enable_ob.read_value()};
                                    };
                     };


let reset_robot10 = () => {
                              {robot10_reset_ob.write_color1()};

                              {setTimeout(function(){robot10_reset_ob.write_color2()},200)};
                                {robot10_reset_ob.write_value1()};
                              } ;

let count_enable_robot10=0 ;
let click_enable_robot10 = () =>{ count_enable_robot10 ++;
  if (count_enable_robot10==1) {
                              {robot10_enable_ob.write_value1()};
                              {robot10_enable_ob.read_value()};
                    };
  if (count_enable_robot10==2) {
                            {count_enable_robot10 =0};
                            {robot10_enable_ob.write_value2()};
                            {robot10_enable_ob.read_value()};
                                    };
                     };


let reset_robot15 = () => {
                              {robot15_reset_ob.write_color1()};

                              {setTimeout(function(){robot15_reset_ob.write_color2()},200)};
                                 {robot15_reset_ob.write_value1()};
                              } ;


let count_enable_robot15=0 ;
let click_enable_robot15 = () =>{ count_enable_robot15 ++;
  if (count_enable_robot15==1) {
                              {robot15_enable_ob.write_value1()};
                              {robot15_enable_ob.read_value()};
                    };
  if (count_enable_robot15==2) {
                            {count_enable_robot15 =0};
                            {robot15_enable_ob.write_value2()};
                            {robot15_enable_ob.read_value()};
                                    };
                     };


let reset_robot05 = () => {
                              {robot05_reset_ob.write_color1()};

                              {setTimeout(function(){robot05_reset_ob.write_color2()},200)};
                                 {robot05_reset_ob.write_value1()};
                              } ;

let count_enable_robot05=0 ;
let click_enable_robot05 = () =>{ count_enable_robot05 ++;
  if (count_enable_robot05==1) {
                              {robot05_enable_ob.write_value1()};
                              {robot05_enable_ob.read_value()};
                    };
  if (count_enable_robot05==2) {
                            {count_enable_robot05 =0};
                            {robot05_enable_ob.write_value2()};
                            {robot05_enable_ob.read_value()};
                                    };
                     };


let  reset_robot03 = () => {
                              {robot03_reset_ob.write_color1()};

                              {setTimeout(function(){robot03_reset_ob.write_color2()},200)};
                                 {robot03_reset_ob.write_value1()};
                              } ;

let count_enable_robot03=0 ;
let click_enable_robot03 = () =>{ count_enable_robot03 ++;
  if (count_enable_robot03==1) {
                              {robot03_enable_ob.write_value1()};
                              {robot03_enable_ob.read_value()};
                    };
  if (count_enable_robot03==2) {
                            {count_enable_robot03 =0};
                            {robot03_enable_ob.write_value2()};
                            {robot03_enable_ob.read_value()};
                                    };
                     };


let  reset_robot_shift = () => {
                              {robot_shift
_reset_ob.write_color1()};

                              {setTimeout(function(){robot_shift_reset_ob.write_color2()},200)};
                                 {robot_shift_reset_ob.write_value1()};
                              } ;

let count_enable_robot_shift=0 ;
let click_enable_robot_shift = () =>{ count_enable_robot0_shift ++;
  if (count_enable_robot_shift==1) {
                              {robot_shift_enable_ob.write_value1()};
                              {robot_shift_enable_ob.read_value()};
                    };
  if (count_enable_robot_shift==2) {
                            {count_enable_robot_shift =0};
                            {robot_shift_enable_ob.write_value2()};
                            {robot_shift_enable_ob.read_value()};
                                    };
                     };

let  reset_robot_V = () => {
                              {robot_V

_reset_ob.write_color1()};

                              {setTimeout(function(){robot_V
_reset_ob.write_color2()},200)};
                                 {robot_V
_reset_ob.write_value1()};
                              } ;

let count_enable_robot_V=0 ;
let click_enable_robot_V = () =>{ count_enable_robot0_V
 ++;
  if (count_enable_robot_V
==1) {
                              {robot_V
_enable_ob.write_value1()};
                              {robot_V
_enable_ob.read_value()};
                    };
  if (count_enable_robot_V
==2) {
                            {count_enable_robot_V
 =0};
                            {robot_V
_enable_ob.write_value2()};
                            {robot_V
_enable_ob.read_value()};
                                    };
                     };

let  reset_robot_H = () => {
                              {robot_H


_reset_ob.write_color1()};

                              {setTimeout(function(){robot_H

_reset_ob.write_color2()},200)};
                                 {robot_H

_reset_ob.write_value1()};
                              } ;

let count_enable_robot_H=0 ;
let click_enable_robot_H = () =>{ count_enable_robot0_V
 ++;
  if (count_enable_robot_H

==1) {
                              {robot_H

_enable_ob.write_value1()};
                              {robot_H

_enable_ob.read_value()};
                    };
  if (count_enable_robot_H

==2) {
                            {count_enable_robot_H

 =0};
                            {robot_H

_enable_ob.write_value2()};
                            {robot_H

_enable_ob.read_value()};
                                    };
                     };

