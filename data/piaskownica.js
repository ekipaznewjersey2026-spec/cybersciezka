// Maszyna do swobodnych ćwiczeń, dostępna w każdej lekcji.
window.PIASKOWNICA={setup:`H=/home/uczen
mkdir -p $H/cwiczenia
cat > $H/czytaj.txt <<'X'
To Twój plac zabaw. Możesz tu wszystko zepsuć: reset przywraca stan początkowy.
Spróbuj: pwd, ls, cd cwiczenia, cat lista.txt, grep kawa lista.txt, find . -name "*.txt"
X
printf 'kawa\\nmleko\\nchleb\\nkawa zbozowa\\n' > $H/cwiczenia/lista.txt`};
