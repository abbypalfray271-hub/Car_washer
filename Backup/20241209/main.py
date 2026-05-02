#!/usr/bin/python3.9
import os
import sys
import eel
import pyads
import json

__version__ = '3.0.0'

# connect to plc and open connection
# route is added automatically to client on Linux, on Windows use the TwinCAT router
# 通讯基本参数固化

ams_id_plc = '5.59.43.40.1.1'

ip_address_plc = '192.168.1.9'

# Connection类实例化
plc = pyads.Connection(ams_id_plc, pyads.PORT_SPS1, ip_address_plc)


# 启动ADS通讯：
@eel.expose
def open_plc_port():
    plc.open()

# 关闭ADS通讯：
@eel.expose
def close_plc_port():
    plc.close()



# 打开通讯Port
open_plc_port()


# 文件路径


# noinspection PyProtectedMember
def _get_real_path(path):
    if getattr(sys, 'frozen', False):
        return os.path.join(sys._MEIPASS, path)
    else:
        return os.path.abspath(path)


cur_path = _get_real_path('.')

path_logger_alarm = os.path.join(cur_path, 'logger_alarm.txt')
path_plc_symbol = os.path.join(cur_path, 'plc_symbol.json')
path_rob15_position = os.path.join(cur_path, 'rob15_position.json')
path_rob15_velocity = os.path.join(cur_path, 'rob15_velocity.json')
path_table_velocity = os.path.join(cur_path, 'table_velocity.json')

# Expose this function to Javascript:读取ADS通讯状态，PLC设备状态


@eel.expose
def read_state():
    return plc.read_state()




# Expose this function to Javascript:改写ADS通讯状态，PLC设备状态


buf = 1000000

@eel.expose
def write_state( ads_state_in,device_state_in,):
    plc.write_control(ads_state=ads_state_in, device_state=device_state_in,
                      data=buf, plc_datatype=pyads.PLCTYPE_DINT)
    return



# 读取配方表json文件：

def read_file(file_name):
    file_open_recipe = open(file_name, 'r')
    curve_json = file_open_recipe.read()
    curve = json.loads(curve_json)
    file_open_recipe.close()
    return curve

#  配方值写入json文件：


def write_file_json(file_name, dic_name):
    file_write_recipe = open(file_name, 'w')
    file_write_recipe.write(json.dumps(dic_name))
    file_write_recipe.close()
    return


#  运行日志文件写入


@eel.expose
def write_file_text( array_name):
    file_logger_size = os.path.getsize(path_logger_alarm)
    if (file_logger_size <= 1024000):
        with open(path_logger_alarm, 'a') as file:
             for item in array_name:
                     file.write(f'{item}\n')
    elif(file_logger_size > 1024000):
        with open(path_logger_alarm, 'w') as file:
             for item in array_name:
                     file.write(f'{item}\n')
    return



# write the plc symbol 

def write_plc_once(name_w, value_w):
    plc.write_by_name(data_name=name_w, value=value_w)
    return

# read the plc symbol

def read_plc_once(name_r):
    return plc.read_by_name(data_name=name_r)



# 建立变量update链接，
# Key：PLC变量；Value:symbol_plc实例对象

def symbol_plc(name_link):
    linking = plc.get_symbol(name=name_link, auto_update=True)
    return linking

# read the plc symbol and expose to Javascript

@eel.expose
def read_plc(name_r):
    rd = symbol_dic[name_r].value

    return rd

# write the plc value to symbol sheet and expose to Javascript
@eel.expose
def write_plc(name_w, value_w):
    symbol_dic[name_w].write(value_w)
    return


# 读入Json文件：

rob15_velocity_dic = read_file(path_rob15_velocity)
symbol_dic = read_file(path_plc_symbol)
rob15_position_dic = read_file(path_rob15_position)
table_velocity_dic = read_file(path_table_velocity)

# 写入PLC变量：table_position_sheet,table_velocity_sheet,rob15_position_sheet：
@eel.expose
def plc_data_write():

    for x in rob15_position_dic:
     write_plc_once(x, rob15_position_dic[x])

    for x in table_velocity_dic:
     write_plc_once(x, table_velocity_dic[x])

    for x in rob15_velocity_dic:
     write_plc_once(x, rob15_velocity_dic[x])

    return

# 建立plc变量链接：

def plc_symbol_link():
    for i in symbol_dic:
         symbol_dic[i] = symbol_plc(i)
    return

# web初始化
plc_symbol_link()
eel.init('.')
eel.start('main.html', port=0)
close_plc_port()



