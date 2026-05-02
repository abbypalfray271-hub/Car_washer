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

# 打开通讯Port
plc.open()

z = plc.ams_netid
print(z)
x = plc.ams_port
print(x)
x = plc.is_open
print(x)
x = plc.get_local_address()
print(x)


y = pyads.pyads_ex.adsPortOpenEx()
print(y)

x = pyads.pyads_ex.adsGetLocalAddressEx(y)
print(x)


# 文件路径


# noinspection PyProtectedMember
def _get_real_path(path):
    if getattr(sys, 'frozen', False):
        return os.path.join(sys._MEIPASS, path)
    else:
        return os.path.abspath(path)


cur_path = _get_real_path('.')

path_plc_symbol = os.path.join(cur_path, 'plc_symbol.json')
path_rob15_position = os.path.join(cur_path, 'rob15_position.json')
path_rob15_velocity = os.path.join(cur_path, 'rob15_velocity.json')
path_table_velocity = os.path.join(cur_path, 'table_velocity.json')

# Expose this function to Javascript:读取ADS通讯状态，PLC设备状态


@eel.expose
def read_state():
    return plc.read_state()

#Run_PLC:


# Expose this function to Javascript:改写ADS通讯状态，PLC设备状态


buf = 1000000

@eel.expose
def write_state( ads_state_in,device_state_in,):
    plc.write_control(ads_state=ads_state_in, device_state=device_state_in,
                      data=buf, plc_datatype=pyads.PLCTYPE_DINT)
    return




x = read_state()
print(x)
"""



#Stop_PLC:
write_state(6,1)
x = read_state()
print(x)

#Reset_PLC:
write_state(2,1)
x = read_state()
print(x)
"""
# 读取配方表文件：

def read_file(file_name):
    file_open_recipe = open(file_name, 'r')
    curve_json = file_open_recipe.read()
    curve = json.loads(curve_json)
    file_open_recipe.close()
    return curve

#  配方值写入文件：


def write_file(file_name, dic_name):
    file_write_recipe = open(file_name, 'w')
    file_write_recipe.write(json.dumps(dic_name))
    file_write_recipe.close()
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

"""
for x in rob15_position_dic:
    write_plc_once(x, rob15_position_dic[x])

for x in table_velocity_dic:
    write_plc_once(x, table_velocity_dic[x])

for x in rob15_velocity_dic:
    write_plc_once(x, rob15_velocity_dic[x])
"""

# 建立plc变量链接：
for i in symbol_dic:
    symbol_dic[i] = symbol_plc(i)

"""    
# plc变量初始化:
for i in symbol_dic:
    write_plc(i,symbol_dic[i])
    i


symbol_dic[".bOperation_Man"] = symbol_plc(".bOperation_Man")
symbol_dic[".bInit_all"] = symbol_plc(".bInit_all")
symbol_dic[".bClose_All"] = symbol_plc(".bClose_All")
symbol_dic[".bIn_Car"] = symbol_plc(".bIn_Car")
symbol_dic[".bReady_Car"] = symbol_plc(".bReady_Car")
symbol_dic[ ".bStart_Washing"] = symbol_plc( ".bStart_Washing")
symbol_dic[ ".bOff_Car"] = symbol_plc( ".bOff_Car")
symbol_dic[ ".bOff_Car_Done"] = symbol_plc( ".bOff_Car_Done")
symbol_dic[ ".bAllStop"] = symbol_plc( ".bAllStop")
symbol_dic[ ".bPause"] = symbol_plc( ".bPause")
symbol_dic[ ".bAll_Reset"] = symbol_plc( ".bAll_Reset")
symbol_dic[ ".bstep_cancel"] = symbol_plc( ".bstep_cancel")

symbol_dic[ ".bstep1"] = symbol_plc( ".bstep1")
symbol_dic[ ".bstep1_man"] = symbol_plc( ".bstep1_man")
symbol_dic[ ".bstep2"] = symbol_plc( ".bstep2")
symbol_dic[ ".bstep2_man"] = symbol_plc( ".bstep2_man")
symbol_dic[ ".bstep4"] = symbol_plc( ".bstep4")
symbol_dic[ ".bstep4_man"] = symbol_plc( ".bstep4_man")
symbol_dic[ ".bstep5"] = symbol_plc( ".bstep5")
symbol_dic[ ".bstep5_man"] = symbol_plc( ".bstep5_man")

symbol_dic[ ".bFault_trig"] = symbol_plc( ".bFault_trig")
"""
# web初始化
eel.init('.')
eel.start('main.html', port=0)


# 关闭ADS通讯：
plc.close()

