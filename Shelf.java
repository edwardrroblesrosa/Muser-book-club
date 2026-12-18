import java.util.Iterator;
import java.util.LinkedList;
import java.util.Queue; 

public class Shelf<E>{
    protected final Queue<E> shelf; 

    public Shelf(){
        this.shelf = new LinkedList<>(); 
    } 

    public void addBook(E item){
        shelf.add(item);
    }
   
    public void printShelf(){
        Iterator<E> itr = shelf.iterator();
        while(itr.hasNext()){
            System.out.println(itr.next());
      
        }


        
        
    }


}


