using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HallBooking.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddImageUrlToHalls : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Halls",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "Halls");
        }
    }
}
