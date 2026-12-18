import java.util.Iterator;
import java.util.LinkedList;
import java.util.Queue; 

public class Shelf<E>{
    protected final Queue<E> shelf; 
    protected Book book; 

    public Shelf(){
        this.shelf = new LinkedList<>(); 
    } 

    public void addBook(E book){
        shelf.add(book);
    }

    public void removeBook(E book){
        shelf.remove(book);
    }
   
    public void printShelf(){
        Iterator<E> itr = shelf.iterator();
        while(itr.hasNext()){
            System.out.println(itr.next());
      
        }
        
    }

    public boolean checkBook(E book){
        if(shelf.contains(book)){
            return true;
        }
        else{
            return false;
        }
    }
}


