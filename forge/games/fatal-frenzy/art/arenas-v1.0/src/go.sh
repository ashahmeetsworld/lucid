A=$1;shift;python3 ${A}_bg.py & python3 ${A}_fg.py & wait;python3 pack.py;bash wide.sh $A "$@"
