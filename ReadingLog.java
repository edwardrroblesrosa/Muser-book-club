import java.util.ArrayList;
import java.util.List;

public class ReadingLog<E>{
    protected List<E> log; 

    public ReadingLog(){
        log = new ArrayList<>(); 
    }

    public void addToLog(E book){
        log.add(book);
    }
    
}