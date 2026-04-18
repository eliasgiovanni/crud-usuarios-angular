import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  currentUser: User = { name: '', email: '', role: 'User' };
  isEditing = false;

  // Injeção de dependência do "Model/Service" no "Controller"
  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(data => this.users = data);
    
  }


  saveUser(): void {
    if (this.isEditing && this.currentUser.id) { 
      
      this.userService.updateUser(this.currentUser.id, this.currentUser).subscribe(() => {
        // O código aqui dentro SÓ roda quando o Node.js avisa: "Atualizei com sucesso!"
        this.loadUsers();
        this.resetForm();
      });
      
    } else {
      
      this.userService.createUser(this.currentUser).subscribe(() => {
        // O código aqui dentro SÓ roda quando o Node.js avisa: "Cadastrei com sucesso!"
        this.loadUsers();
        this.resetForm();
      });
      
    }
  }

  editUser(user: User): void {
    this.currentUser = { ...user };
    this.isEditing = true;
  }

  deleteUser(id: number | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }

  resetForm(): void {
    this.currentUser = { name: '', email: '', role: 'User' };
    this.isEditing = false;
  }
}