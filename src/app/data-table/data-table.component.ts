import { Component, OnInit } from '@angular/core';

interface RecordType {
  name: string;
  age: number;
  salary: number;
  country: string;
  dob: string;
  isActive: boolean;
}

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.css']
})
export class DataTableComponent implements OnInit {
  data: RecordType[] = [];
  filteredData: RecordType[] = [];

  filters = {
    name: '',
    country: '',
    minAge: null as number | null,
    maxAge: null as number | null,
    minSalary: null as number | null,
    maxSalary: null as number | null,
    startDate: '',
    endDate: '',
    isActive: ''
  };

  ngOnInit() {
    this.generateMockData();
    this.filteredData = [...this.data];
  }

  // Generating fake data (50,000 records)
  generateMockData() {
    const names = ['Sanchari', 'Aarav', 'Mira', 'Rohan', 'Ananya', 'Karan'];
    const countries = ['India', 'USA', 'UAE', 'Japan', 'UK', 'Canada'];

    this.data = Array.from({ length: 50000 }, (_, i) => ({
      name: names[Math.floor(Math.random() * names.length)],
      age: Math.floor(Math.random() * 50) + 18,
      salary: Math.floor(Math.random() * 90000) + 10000,
      country: countries[Math.floor(Math.random() * countries.length)],
      dob: this.randomDate(new Date(1970, 0, 1), new Date(2005, 0, 1)),
      isActive: Math.random() < 0.5
    }));
  }

  randomDate(start: Date, end: Date) {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString().split('T')[0];
  }

  applyFilters() {
    this.filteredData = this.data.filter(item => {
      const matchName = this.filters.name
        ? item.name.toLowerCase().includes(this.filters.name.toLowerCase())
        : true;

      const matchCountry = this.filters.country
        ? item.country.toLowerCase().includes(this.filters.country.toLowerCase())
        : true;

      const matchAge =
        (this.filters.minAge === null || item.age >= this.filters.minAge) &&
        (this.filters.maxAge === null || item.age <= this.filters.maxAge);

      const matchSalary =
        (this.filters.minSalary === null || item.salary >= this.filters.minSalary) &&
        (this.filters.maxSalary === null || item.salary <= this.filters.maxSalary);

      const matchDate =
        (!this.filters.startDate || item.dob >= this.filters.startDate) &&
        (!this.filters.endDate || item.dob <= this.filters.endDate);

      const matchActive =
        this.filters.isActive === ''
          ? true
          : this.filters.isActive === 'true'
          ? item.isActive
          : !item.isActive;

      return matchName && matchCountry && matchAge && matchSalary && matchDate && matchActive;
    });
  }

  resetFilters() {
    this.filters = {
      name: '',
      country: '',
      minAge: null,
      maxAge: null,
      minSalary: null,
      maxSalary: null,
      startDate: '',
      endDate: '',
      isActive: ''
    };
    this.filteredData = [...this.data];
  }
}
