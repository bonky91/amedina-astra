for n in "$@"; do montage $(printf 'finalart/screens/%s-1.jpg ' $(seq $n $((n+9)))) -tile 5x -geometry 200x250+1+1 finalart/ch$n.jpg; done
