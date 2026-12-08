def concacetenar_listas(*listas):
    """Recebe 3 listas e logo em seguida as concatena"""
    resultado = []
    for lista in listas:
        for item in lista:
            resultado.append(item)
    return resultado

lista1 = ["Jonathan"]
lista2 = [1,2,3,4,5]
lista3 = ["FIAP"]

resultado = concacetenar_listas(lista1, lista2, lista3)
print(f"Lista concatenada: {resultado}")