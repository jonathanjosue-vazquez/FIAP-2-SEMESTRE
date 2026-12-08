from sympy import *
x, h = symbols('x h')
f = 3*x+5
print(diff(f, x))

x, h = symbols('x h')
f = x**2 + 4*x
print(diff(f, x))

x, h = symbols('x h')
f = 2*x**2 + 6*x - 3
print(diff(f, x))

x,h = symbols('x h')
f = x**3 - 2*x**2 + 3*x
print(diff(f, x))

x, h = symbols('x h')
f = Integer(8)
print(diff(f, x))