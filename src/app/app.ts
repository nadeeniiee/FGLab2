import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  recipeName: string = "";
  orders: number | null = null;
  mainIngredients: string = "";

  updateRecipe(newName: string, newOrders: string, newIngredients: string) {
    this.recipeName = newName;
    this.orders = Number(newOrders);
    this.mainIngredients = newIngredients;
  }
}