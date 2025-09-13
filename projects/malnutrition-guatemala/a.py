from bs4 import BeautifulSoup

# Caminho do arquivo HTML de entrada
arquivo_html = "index.html"

with open(arquivo_html, "r", encoding="utf-8") as f:
    conteudo = f.read()

soup = BeautifulSoup(conteudo, "html.parser")

for a_tag in soup.find_all("a"):
    if a_tag.has_attr("href"):
        valor = a_tag["href"]
        # Remove apenas se NÃO começa com "chk"
        if not valor.startswith("chk"):
            del a_tag["href"]

with open("saida.html", "w", encoding="utf-8") as f:
    f.write(str(soup))

print("hrefs removidos, exceto os que começam com 'chk'. Resultado salvo em saida.html")
