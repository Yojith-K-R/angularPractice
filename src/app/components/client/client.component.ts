import { Component,inject,OnInit } from '@angular/core';
import { ClientService } from '../../service/client.service';
import { Product } from '../../models/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss'
})
export class ClientComponent implements OnInit{

  products:Product[]=[]
  product:Product=new Product()
  
  clientService=inject(ClientService)
  ngOnInit(): void {
    this.getProducts()
      
  }

  getProducts(){
    this.clientService.getAllObjects().subscribe((res:Product[])=>{
      this.products=res
      console.log(this.products)
    })
  }
  submitForm(){
    console.log("submiting product "+JSON.stringify(this.product))
    this.clientService.postProduct(this.product).subscribe(res=>{
      console.log(res)
    })
  }

}
