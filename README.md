# UniformApp.Api (Skeleton v2)

## Yêu cầu
- Visual Studio 2022
- .NET 8 SDK
- SQL Server local (Developer/Express) trên `localhost`
- EF Core Tools: `dotnet tool install --global dotnet-ef`

## Chạy lần đầu
1. Mở thư mục `UniformApp.Api` bằng VS 2022.
2. **launchSettings.json** đã cấu hình sẵn để **mở thẳng Swagger** khi F5. Cổng mặc định: `https://localhost:7240`.
3. Kiểm tra `appsettings.Development.json` connection string đến `UniformDb`.
4. Tạo migration & database:
   ```bash
   dotnet restore
   dotnet ef migrations add Init
   dotnet ef database update
   ```
5. Chạy API: F5 hoặc `dotnet run`. Trình duyệt sẽ tự mở `https://localhost:7240/swagger`.

## Tạo user và đăng nhập
- POST `api/auth/register` với body:
  ```json
  {"email":"admin@local","password":"Admin1234","fullName":"Admin","department":"IT"}
  ```
- POST `api/auth/login` để nhận `{ token }` rồi Authorize (Bearer) cho các API khác.

## Danh mục mẫu
```sql
INSERT INTO ClothingCatalog(Code,Name,Category,IsActive) VALUES
 ('SHIRT-SS','Áo sơ mi ngắn tay','Shirt',1),
 ('PANT-BLUE','Quần xanh','Pant',1),
 ('SHOES-ESD','Giày ESD','Shoes',1);
INSERT INTO SizeSets(ItemId,SizeLabel) VALUES
 (1,'S'),(1,'M'),(1,'L'),
 (2,'28'),(2,'30'),(2,'32'),
 (3,'39'),(3,'40'),(3,'41'),(3,'42');
```

## Mẹo
- Nếu trình duyệt báo không tin cậy HTTPS dev: chạy `dotnet dev-certs https --trust`.
- Nếu port khác 7240/5191 (do VS), kiểm tra ở **Debug properties** hoặc file `Properties/launchSettings.json` → `applicationUrl`.
```
