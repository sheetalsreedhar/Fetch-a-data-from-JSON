/**
* Path: Tasks/Fetch a data from JSON/js/main.js
* Filename: Main.js
* Description: Fetching a data from JSON
* CreateAt: 01-06-2021
*/



$(document).ready(function(){
    var count=10;
    var page = 1,pagelimit = count;
    totalrecord = 100;
  
  fetchData();
$("#maxRows").change(function(){
    count= $(this).val();
    pagelimit=count;
    page =1;
    console.log("count",count);
    fetchData();
});
    console.log(pagelimit);
  
                  
  // handling the prev-btn
  $(".prev-btn").on("click", function(){
    if (page > 1) {
      page--;
      fetchData();
    }
    console.log("Prev Page: " + page);
  });
  
  // handling the next-btn
  $(".next-btn").on("click", function(){
    if (page * pagelimit < totalrecord) {
      page++;
      fetchData();
    } else if(page*pagelimit===totalrecord){
      console.log("No records availabe")
      alert("No records available")
      $('.next-btn').prop("disabled","true");
    }
     console.log("Next Page: " + page,pagelimit);
  
  });

  //fetch data from JSON
 function fetchData() {
   
    $.ajax({
      url: "http://jsonplaceholder.typicode.com/posts?_page="+page+"&_limit="+pagelimit,
      type: "GET",
      data: {
        page: page,
        pagelimit: pagelimit
      },
      success: function(data) {
        $('#table_body').empty();
        var end = pagelimit,start=0;
		for(var i=start;i<end;i++){
	    var emp_table= " ";
	    var obj=data[i];
	    emp_table = "<tr><td>" + obj.id + "</td><td>" + obj.title +  "</td><td>"  + obj.body +"  </td></tr>";
	     $('#table_body').append(emp_table);
	   }
         
      },
      error: function(jqXHR, textStatus, errorThrown) {
        console.log(jqXHR);
        console.log(textStatus);
        console.log(errorThrown);
      }
    });
  }
  
  });