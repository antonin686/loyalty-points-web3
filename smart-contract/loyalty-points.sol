// SPDX-License-Identifier: MIT
pragma solidity >=0.8.2 <0.9.0;

contract LoyaltyPoints {
    address public owner;
    mapping(address => uint256) public points;

    event PointsAdded(address indexed user, uint256 amount);
    event PointsRedeemed(address indexed user, uint256 amount);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not Authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function addPoints(address _user, uint256 _amount) external onlyOwner {
        points[_user] += _amount;
        emit PointsAdded(_user, _amount);
    }

    function redeemPoints(uint256 _amount) external {
        require(points[msg.sender] >= _amount, "Not enough points");
        points[msg.sender] -= _amount;
        emit PointsRedeemed(msg.sender, _amount);
    }

    function checkBalance(address _user) external view returns (uint256) {
        return points[_user];
    }
}
