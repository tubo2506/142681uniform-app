using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace UniformApp.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddUserSizesAndNotificationsApi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PantSize",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ShirtSize",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ShoeSize",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PantSize",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "ShirtSize",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "ShoeSize",
                table: "AspNetUsers");
        }
    }
}
