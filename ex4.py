def media():
    """calcula a média aritmética"""
    a = int(input("Digite a primeira nota: "))
    b = int(input("Digite a segunda nota: "))
    c = int(input("Digite a terceira nota: "))
    return (a+b+c)/3
media = media()
print(f"A média é {media}")